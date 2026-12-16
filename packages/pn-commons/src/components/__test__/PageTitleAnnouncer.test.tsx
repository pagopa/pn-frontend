import { Suspense, lazy, useState } from 'react';
import { Link, Route, Routes, useNavigate, useParams } from 'react-router-dom';

import { Dialog } from '@mui/material';
import userEvent from '@testing-library/user-event';

import { act, fireEvent, render, screen, waitFor } from '../../test-utils';
import { LoadingOverlay } from '../Loading/LoadingOverlay';
import PageTitleAnnouncer from '../PageTitleAnnouncer';

const getStartPoint = () => document.getElementById('page-title-announcer');

// rendered by two routes, as the notifications of the user and of the delegator
const Notifications = () => {
  const { mandateId } = useParams();
  return <h1>{mandateId ? `Notifiche di ${mandateId}` : 'Notifiche'}</h1>;
};

const Filters = () => {
  const navigate = useNavigate();
  return (
    <>
      <h1>Filtri</h1>
      <button onClick={() => navigate('/filters?page=2')}>Next</button>
    </>
  );
};

const Language = () => {
  const [title, setTitle] = useState('Recapiti');
  return (
    <>
      <h1>{title}</h1>
      <button onClick={() => setTitle('Contacts')}>English</button>
    </>
  );
};

const PageWithDialog = () => (
  <>
    <h1>Deleghe</h1>
    <Dialog open>
      <button>Close</button>
    </Dialog>
  </>
);

const renderApp = (route = '/notifications', children: React.ReactNode = null) =>
  render(
    <>
      <PageTitleAnnouncer />
      <nav>
        <Link to="/notifications">My notifications</Link>
        <Link to="/notifications/Mario">Delegator notifications</Link>
        <Link to="/dialog">Dialog</Link>
      </nav>
      <Routes>
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/notifications/:mandateId" element={<Notifications />} />
        <Route path="/filters" element={<Filters />} />
        <Route path="/language" element={<Language />} />
        <Route path="/dialog" element={<PageWithDialog />} />
        {children}
      </Routes>
    </>,
    { route }
  );

describe('PageTitleAnnouncer', () => {
  beforeEach(() => {
    // eslint-disable-next-line functional/immutable-data
    document.title = 'SEND';
  });

  it('announces the first page and restores the document title on unmount', () => {
    const { unmount } = renderApp();
    expect(document.title).toBe('Notifiche - SEND');
    expect(getStartPoint()).toHaveTextContent('Notifiche');
    expect(getStartPoint()).toHaveFocus();

    unmount();
    expect(document.title).toBe('SEND');
  });

  it('announces the new page when two routes share the same component', async () => {
    renderApp();
    const heading = screen.getByRole('heading');
    const link = screen.getByRole('link', { name: 'Delegator notifications' });
    await userEvent.click(link);

    // same DOM element: the component was not mounted again
    expect(screen.getByRole('heading')).toBe(heading);
    expect(getStartPoint()).toHaveTextContent('Notifiche di Mario');
    expect(getStartPoint()).toHaveFocus();
    expect(document.title).toBe('Notifiche di Mario - SEND');
  });

  it('does not move the focus when only the query string changes', async () => {
    renderApp('/filters');
    const button = screen.getByRole('button', { name: 'Next' });
    await userEvent.click(button);
    expect(button).toHaveFocus();
  });

  it('updates the title without moving the focus when the language changes', async () => {
    renderApp('/language');
    const button = screen.getByRole('button', { name: 'English' });
    await userEvent.click(button);
    await waitFor(() => expect(document.title).toBe('Contacts - SEND'));
    expect(getStartPoint()).toHaveTextContent('Contacts');
    expect(button).toHaveFocus();
  });

  it('does not take the focus out of a dialog', async () => {
    renderApp();
    await userEvent.click(screen.getByRole('link', { name: 'Dialog' }));
    expect(document.title).toBe('Deleghe - SEND');
    expect(getStartPoint()).not.toHaveFocus();
    expect(document.activeElement?.closest('.MuiDialog-root')).toBeInTheDocument();
  });

  it('waits for the title when the code of the page is still loading', async () => {
    // eslint-disable-next-line functional/no-let
    let loadPage: () => void = () => {};
    const LazyPage = lazy(
      () =>
        new Promise<{ default: React.FC }>((resolve) => {
          loadPage = () => resolve({ default: () => <h1>Stato della piattaforma</h1> });
        })
    );
    render(
      <>
        <PageTitleAnnouncer />
        <Suspense fallback={<p>Loading</p>}>
          <Link to="/lazy">Status</Link>
          <Routes>
            <Route path="/" element={<h1>Notifiche</h1>} />
            <Route path="/lazy" element={<LazyPage />} />
          </Routes>
        </Suspense>
      </>
    );
    expect(getStartPoint()).toHaveFocus();
    const link = screen.getByRole('link', { name: 'Status' });
    link.focus();
    fireEvent.click(link);
    // the title of the previous page is not announced again
    expect(await screen.findByText('Loading')).toBeInTheDocument();
    await waitFor(() => expect(getStartPoint()).toBeEmptyDOMElement());
    expect(getStartPoint()).not.toHaveFocus();

    await act(async () => loadPage());
    await waitFor(() => expect(getStartPoint()).toHaveFocus());
    expect(getStartPoint()).toHaveTextContent('Stato della piattaforma');
  });

  it('waits for the end of the loading overlay', async () => {
    const { testStore } = render(
      <>
        <PageTitleAnnouncer />
        <LoadingOverlay />
        <Routes>
          <Route path="/" element={<Link to="/detail">Detail</Link>} />
          <Route path="/detail" element={<h1>Dettaglio notifica</h1>} />
        </Routes>
      </>
    );
    const meta = { requestId: 'task' };
    act(() => void testStore.dispatch({ type: 'task/pending', meta }));
    expect(screen.getByRole('status')).toHaveFocus();
    fireEvent.click(screen.getByText('Detail'));
    expect(screen.getByRole('status')).toHaveFocus();

    act(() => void testStore.dispatch({ type: 'task/fulfilled', meta }));
    await waitFor(() => expect(getStartPoint()).toHaveFocus());
    expect(getStartPoint()).toHaveTextContent('Dettaglio notifica');
  });
});
