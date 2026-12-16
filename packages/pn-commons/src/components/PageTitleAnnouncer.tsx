import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';

import { Box } from '@mui/material';
import { visuallyHidden } from '@mui/utils';

const MAIN_HEADING_SELECTOR = 'h1, [role="heading"][aria-level="1"]';

// While the code of a page is loading, Suspense keeps the previous page in the DOM but hides it
const HIDDEN_SELECTOR = '[style*="display: none"]';

const getPageTitle = () =>
  Array.from(document.querySelectorAll(MAIN_HEADING_SELECTOR))
    .find((heading) => !heading.closest(HIDDEN_SELECTOR))
    ?.textContent?.trim() ?? '';

/**
 * Gives to every page the behavior of a page loaded by the browser. It must be rendered once in
 * the App, under the router and before the layout. The page title is the main heading (h1).
 * - The document title describes the page: "Page title - App title" (WCAG 2.4.2).
 * - When the pathname changes, the focus moves to the start point of the page (the element rendered
 *   here): screen readers announce the page title and the Tab key starts from the header.
 *   The focus is not moved if it is inside a dialog.
 */
const PageTitleAnnouncer: React.FC = () => {
  const { pathname } = useLocation();
  const [defaultDocumentTitle] = useState(document.title);
  const [pageTitle, setPageTitle] = useState('');
  const startPointRef = useRef<HTMLElement>(null);
  const isPageToAnnounce = useRef(false);

  useEffect(() => {
    // eslint-disable-next-line functional/immutable-data
    isPageToAnnounce.current = true;
  }, [pathname]);

  useEffect(() => {
    // eslint-disable-next-line functional/immutable-data
    document.title = [pageTitle, defaultDocumentTitle].filter(Boolean).join(' - ');
    return () => {
      // eslint-disable-next-line functional/immutable-data
      document.title = defaultDocumentTitle;
    };
  }, [pageTitle]);

  useEffect(() => {
    const checkPage = () => {
      const currentTitle = getPageTitle();
      if (currentTitle !== pageTitle) {
        // this effect runs again when the start point contains the new title
        setPageTitle(currentTitle);
        return;
      }
      const activeElement = document.activeElement;
      // the loading overlay keeps the focus until it is closed: the page is announced after that
      if (
        !currentTitle ||
        !isPageToAnnounce.current ||
        activeElement?.closest('[aria-busy="true"]')
      ) {
        return;
      }
      // eslint-disable-next-line functional/immutable-data
      isPageToAnnounce.current = false;
      if (!activeElement?.closest('[role="dialog"], .MuiDialog-root')) {
        startPointRef.current?.focus();
      }
    };

    checkPage();
    // the title can be rendered after the navigation (e.g. when the data of the page are loaded)
    // and it can change while the page is shown (e.g. when the language changes)
    const observer = new MutationObserver(checkPage);
    observer.observe(document.body, { childList: true, characterData: true, subtree: true });
    return () => observer.disconnect();
  }, [pathname, pageTitle]);

  return (
    <Box ref={startPointRef} id="page-title-announcer" tabIndex={-1} sx={{ ...visuallyHidden }}>
      {pageTitle}
    </Box>
  );
};

export default PageTitleAnnouncer;
