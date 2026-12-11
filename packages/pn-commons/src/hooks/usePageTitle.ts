import { useEffect, useRef } from 'react';

type HistoryState = { key?: string } | null;

// react-router stores in the history state a different key for every page shown
// (also after a redirect); the first page has no key in the history state.
const getHistoryKey = () => (window.history.state as HistoryState)?.key ?? 'default';

/**
 * Start point of the page: hidden element placed as first element of the body, before the app.
 * When a page is shown it contains the page title and receives the focus.
 * It is outside the root element of the app because React listens to the click events on the root
 * element, so screen readers would announce every element inside it as "clickable".
 */
const createPageTitleAnchor = () => {
  const anchor = document.createElement('div');
  // eslint-disable-next-line functional/immutable-data
  anchor.id = 'page-title-anchor';
  // it can receive the focus from the code, but it is not reached with the Tab key
  // eslint-disable-next-line functional/immutable-data
  anchor.tabIndex = -1;
  // hidden from view, but read by screen readers (same rules of visuallyHidden of MUI)
  // eslint-disable-next-line functional/immutable-data
  anchor.style.cssText =
    'position:absolute;width:1px;height:1px;margin:-1px;padding:0;border:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;';
  return anchor;
};
const pageTitleAnchor = createPageTitleAnchor();

const getPageTitleAnchor = () => {
  if (!pageTitleAnchor.isConnected) {
    document.body.prepend(pageTitleAnchor);
  }
  return pageTitleAnchor;
};

const defaultDocumentTitle = document.title;
// lastKey is null when the app is loaded, so the title is announced also on the first page shown
// (or a reloaded page): the browser reads the default document title before the app sets the
// title of the page
const navigationState: { lastKey: string | null; trigger: Element | null } = {
  lastKey: null,
  trigger: null,
};

// Element used to start the last navigation (a link clicked or activated with the keyboard,
// or the element focused when the browser back/forward buttons are used)
const saveNavigationTrigger = (element: EventTarget | null) => {
  // eslint-disable-next-line functional/immutable-data
  navigationState.trigger = element instanceof Element ? element : null;
};
// A link activated with the Enter key fires a click event too. The listener uses the capture
// phase, so the element is saved before any other handler starts the navigation.
document.addEventListener('click', (event) => saveNavigationTrigger(event.target), true);
window.addEventListener('popstate', () => saveNavigationTrigger(document.activeElement));

const getDocumentTitle = (pageTitle: string) =>
  defaultDocumentTitle ? `${pageTitle} - ${defaultDocumentTitle}` : pageTitle;

/**
 * Moves the focus to the start point of the page when a page is shown (first page, navigation or
 * redirect), as when a page is loaded: screen readers announce the title of the new page (instead
 * of losing the focus on an element that is no longer rendered) and the Tab key starts again from
 * the header and the side menu, before the content of the page.
 * The focus is not moved to the title (h1) because the Tab key would start from the middle of the
 * page, skipping the header and the side menu.
 * The focus is not moved:
 * - if the page is the same (e.g. the title is rendered again);
 * - if the page has already placed it inside its content or inside a dialog;
 * - if the user has moved it after the navigation started (e.g. while the page was loading).
 */
const focusTitleAfterNavigation = (title: HTMLElement, replacesPage: boolean) => {
  const historyKey = getHistoryKey();
  // a content that replaces the page without a navigation (e.g. the confirmation shown after
  // a form is sent) is a new page for the user, even if the history key is the same
  if (historyKey === navigationState.lastKey && !replacesPage) {
    return;
  }
  // eslint-disable-next-line functional/immutable-data
  navigationState.lastKey = historyKey;

  const activeElement = document.activeElement;
  if (activeElement && activeElement !== document.body) {
    // the page has already focused one of its elements or an open dialog: keep it
    const isFocusHandledByPage =
      title.closest('main')?.contains(activeElement) || activeElement.closest('[role="dialog"]');
    // the focus is no longer on the element that started the navigation: the user has moved it
    // while the new page was loading, so it must not be taken back
    const isFocusMovedByUser =
      !navigationState.trigger || !activeElement.contains(navigationState.trigger);
    if (isFocusHandledByPage || isFocusMovedByUser) {
      return;
    }
  }
  // the start point is at the top of the page, so the page is also scrolled to the top
  getPageTitleAnchor().focus();
};

type Options = {
  /**
   * The component replaces the content of the page without a navigation (same url), e.g. the
   * confirmation shown after a form is sent: its title is announced when it is shown.
   */
  replacesPage?: boolean;
};

/**
 * Returns the ref to set on the title (h1) of the page. Its text is used as document title and
 * it is announced when the page is shown (see focusTitleAfterNavigation).
 */
export const usePageTitle = <T extends HTMLElement = HTMLElement>({
  replacesPage = false,
}: Options = {}) => {
  const titleRef = useRef<T>(null);

  // every page must have a title that describes it (WCAG 2.4.2): "Page title - App title".
  // The start point of the page contains only the page title: the screen reader already reads
  // the name of the app (document title), so it is not repeated.
  // This effect is declared first, so the text is ready before the focus is moved.
  useEffect(() => {
    const pageTitle = titleRef.current?.textContent?.trim();
    if (pageTitle) {
      // eslint-disable-next-line functional/immutable-data
      document.title = getDocumentTitle(pageTitle);
      // eslint-disable-next-line functional/immutable-data
      getPageTitleAnchor().textContent = pageTitle;
    }
  });

  useEffect(() => {
    if (titleRef.current) {
      focusTitleAfterNavigation(titleRef.current, replacesPage);
    }
  }, []);

  // when the page is left the default title is restored, so a page without title
  // does not keep the title of the previous page
  useEffect(
    () => () => {
      // eslint-disable-next-line functional/immutable-data
      document.title = defaultDocumentTitle;
      // eslint-disable-next-line functional/immutable-data
      getPageTitleAnchor().textContent = '';
    },
    []
  );

  return titleRef;
};
