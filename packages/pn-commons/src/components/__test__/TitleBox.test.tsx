import { vi } from 'vitest';

import { render, screen } from '../../test-utils';
import TitleBox from '../TitleBox';

// TitleBox reads the document title and the history state when the module is loaded,
// so they must be set before the imports
vi.hoisted(() => {
  document.title = 'SEND';
  window.history.replaceState(null, '');
});

// simulates a client side navigation done by react-router (it stores a new key in the history state)
const navigateTo = (key: string) => {
  window.history.pushState({ key, idx: 1 }, '');
};

const renderPage = (title = 'Page title') =>
  render(
    <>
      <button>Side menu item</button>
      <main>
        <TitleBox title={title} />
      </main>
    </>
  );

describe('test TitleBox component', () => {
  afterEach(() => {
    (document.activeElement as HTMLElement | null)?.blur();
  });

  // keep this test first: it checks the state of the app when it is loaded for the first time
  it('does not move the focus on the first page shown', () => {
    renderPage();
    expect(screen.getByRole('heading', { name: 'Page title' })).not.toHaveFocus();
  });

  it('renders the full component', () => {
    const { container } = render(<TitleBox title={'Test title'} subTitle={'Test subtitle'} />);
    expect(container).toHaveTextContent(/test title/i);
    expect(container).toHaveTextContent(/test subtitle/i);
  });

  it('renders the title as a level 1 heading that can receive the focus programmatically', () => {
    renderPage();
    const heading = screen.getByRole('heading', { level: 1, name: 'Page title' });
    expect(heading).toHaveAttribute('tabindex', '-1');
  });

  it('moves the focus to the title after a navigation', () => {
    navigateTo('navigation-1');
    renderPage();
    expect(screen.getByRole('heading', { name: 'Page title' })).toHaveFocus();
  });

  it('moves the focus to the title when the navigation starts from an element outside the page content', () => {
    const { unmount } = renderPage('First page');
    screen.getByRole('button', { name: 'Side menu item' }).focus();
    unmount();
    navigateTo('navigation-2');
    renderPage('Second page');
    expect(screen.getByRole('heading', { name: 'Second page' })).toHaveFocus();
  });

  it('moves the focus only once for the same navigation', () => {
    navigateTo('navigation-3');
    const { unmount } = renderPage();
    unmount();
    renderPage();
    expect(screen.getByRole('heading', { name: 'Page title' })).not.toHaveFocus();
  });

  it('does not move the focus if the page has already focused one of its elements', () => {
    navigateTo('navigation-4');
    render(
      <main>
        <input aria-label="Email" autoFocus />
        <TitleBox title="Page title" />
      </main>
    );
    expect(screen.getByRole('textbox', { name: 'Email' })).toHaveFocus();
    expect(screen.getByRole('heading', { name: 'Page title' })).not.toHaveFocus();
  });

  it('does not move the focus if it is inside a dialog', () => {
    render(
      <div role="dialog" aria-label="Dialog">
        <button>Confirm</button>
      </div>
    );
    screen.getByRole('button', { name: 'Confirm' }).focus();
    navigateTo('navigation-5');
    renderPage();
    expect(screen.getByRole('button', { name: 'Confirm' })).toHaveFocus();
  });

  it('sets the document title with the page title', () => {
    renderPage();
    expect(document.title).toBe('Page title - SEND');
  });

  it('uses the text of the title when it is not a string', () => {
    render(
      <TitleBox
        title={
          <>
            Notifiche <span>delegate</span>
          </>
        }
      />
    );
    expect(document.title).toBe('Notifiche delegate - SEND');
  });

  it('updates the document title when the title changes', () => {
    const { rerender } = render(<TitleBox title="Notifiche" />);
    expect(document.title).toBe('Notifiche - SEND');
    rerender(<TitleBox title="Notifications" />);
    expect(document.title).toBe('Notifications - SEND');
  });

  it('restores the default document title when the page is left', () => {
    const { unmount } = renderPage();
    expect(document.title).toBe('Page title - SEND');
    unmount();
    expect(document.title).toBe('SEND');
  });
});
