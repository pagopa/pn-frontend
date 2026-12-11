import { vi } from 'vitest';

import { cleanup, render } from '@testing-library/react';

// the hook keeps the navigation state at module level: every test imports a fresh copy
const loadHook = async () => {
  vi.resetModules();
  return (await import('../usePageTitle')).usePageTitle;
};

const setHistoryKey = (key?: string) => window.history.replaceState(key ? { key } : null, '');

const getAnchor = () => document.getElementById('page-title-anchor');

describe('usePageTitle', () => {
  beforeEach(() => {
    // eslint-disable-next-line functional/immutable-data
    document.title = 'SEND';
    setHistoryKey();
  });

  afterEach(() => {
    cleanup();
    getAnchor()?.remove();
  });

  it('sets the document title and the start point text, and restores them on unmount', async () => {
    const usePageTitle = await loadHook();
    const Page = () => {
      const titleRef = usePageTitle<HTMLHeadingElement>();
      return <h1 ref={titleRef}>Notifiche</h1>;
    };

    const { unmount } = render(<Page />);
    expect(document.title).toBe('Notifiche - SEND');
    expect(getAnchor()).toHaveTextContent('Notifiche');

    unmount();
    expect(document.title).toBe('SEND');
    expect(getAnchor()).toHaveTextContent('');
  });

  it('moves the focus to the start point when the page is shown', async () => {
    const usePageTitle = await loadHook();
    const Page = () => {
      const titleRef = usePageTitle<HTMLHeadingElement>();
      return <h1 ref={titleRef}>Deleghe</h1>;
    };

    render(<Page />);
    expect(getAnchor()).toHaveFocus();
  });

  it('does not move the focus again if the page is the same (same history key)', async () => {
    const usePageTitle = await loadHook();
    const Page = ({ title }: { title: string }) => {
      const titleRef = usePageTitle<HTMLHeadingElement>();
      return (
        <main>
          <h1 ref={titleRef}>{title}</h1>
          <button>Action</button>
        </main>
      );
    };

    const { unmount, getByRole } = render(<Page title="Deleghe" />);
    unmount();
    // a component with a title is shown again without a navigation
    const outside = document.createElement('button');
    document.body.appendChild(outside);
    outside.focus();
    render(<Page title="Deleghe" />);
    expect(outside).toHaveFocus();
    expect(getByRole('heading', { name: 'Deleghe' })).toBeInTheDocument();
    outside.remove();
  });

  it('moves the focus when the content replaces the page without a navigation', async () => {
    const usePageTitle = await loadHook();
    const Form = () => {
      const titleRef = usePageTitle<HTMLHeadingElement>();
      return <h1 ref={titleRef}>Nuova delega</h1>;
    };
    const Confirmation = () => {
      const titleRef = usePageTitle<HTMLHeadingElement>({ replacesPage: true });
      return <h1 ref={titleRef}>Delega creata</h1>;
    };

    const { rerender } = render(<Form />);
    expect(getAnchor()).toHaveFocus();
    // the user sends the form: the focus is on the button that is removed
    (document.activeElement as HTMLElement | null)?.blur();

    rerender(<Confirmation />);
    expect(getAnchor()).toHaveFocus();
    expect(getAnchor()).toHaveTextContent('Delega creata');
    expect(document.title).toBe('Delega creata - SEND');
  });

  it('does not take the focus back if the user moved it while the page was loading', async () => {
    const usePageTitle = await loadHook();
    const Page = () => {
      const titleRef = usePageTitle<HTMLHeadingElement>();
      return <h1 ref={titleRef}>Recapiti</h1>;
    };

    const link = document.createElement('a');
    link.href = '#';
    const other = document.createElement('button');
    document.body.append(link, other);
    // the navigation starts from the link, then the user moves the focus to another element
    link.click();
    other.focus();
    setHistoryKey('new-page');

    render(<Page />);
    expect(other).toHaveFocus();
    link.remove();
    other.remove();
  });
});
