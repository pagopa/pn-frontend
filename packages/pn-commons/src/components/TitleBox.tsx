import { ReactNode } from 'react';

import { Grid, GridProps, GridSize, SxProps, Theme, Typography } from '@mui/material';
import { Variant } from '@mui/material/styles/createTypography';

import { usePageTitle } from '../hooks/usePageTitle';

type Props = {
  /** Title of the page to render */
  title: ReactNode;
  /** Button near the title */
  titleButton?: ReactNode;
  /** Subtitle (optional) of the page to render */
  subTitle?: string | JSX.Element;
  /** Gridsize for title on mobile devices */
  mbTitle?: GridSize;
  /** style for title Grid item */
  propsTitle?: GridProps;
  mtGrid?: number;
  /** Gridsize for subtitle on mobile devices */
  mbSubTitle?: number;
  /** Typography variant for title */
  variantTitle?: Variant;
  /** Typography component for title */
  componentTitle?: React.ElementType;
  /** Typography variant for subtitle */
  variantSubTitle?: Variant;
  /** style to apply */
  sx?: SxProps<Theme>;
  /** paragraph component */
  children?: React.ReactNode;
};

// This part now lives in hooks/usePageTitle.ts, with the fixes (focus on a hidden start point
// before the header instead of the h1, page name announced also on the first page and after a
// redirect, no focus move if the user has moved it while the new page was loading).
// Previous version, kept as reference:
/*
type HistoryState = { key?: string } | null;

const getHistoryKey = () => (window.history.state as HistoryState)?.key;

// Values read when the app is loaded: the first page shown (or a reloaded page)
// must keep the browser default behaviour, so the heading is focused only after a navigation.
const defaultDocumentTitle = document.title;
const navigationState = { lastFocusedKey: getHistoryKey() };

const getDocumentTitle = (pageTitle: string) =>
  defaultDocumentTitle ? `${pageTitle} - ${defaultDocumentTitle}` : pageTitle;

// Moves the focus to the page title after a client side navigation, so that screen readers
// announce the new page instead of losing the focus on an element that is no longer rendered.
// The focus is not moved if the page has already placed it inside its content or inside a dialog.
const focusTitleAfterNavigation = (heading: HTMLElement) => {
  const historyKey = getHistoryKey();
  if (historyKey === navigationState.lastFocusedKey) {
    return;
  }
  // eslint-disable-next-line functional/immutable-data
  navigationState.lastFocusedKey = historyKey;

  const activeElement = document.activeElement;
  const isFocusHandledByPage =
    activeElement &&
    activeElement !== document.body &&
    (heading.closest('main')?.contains(activeElement) || activeElement.closest('[role="dialog"]'));
  if (isFocusHandledByPage) {
    return;
  }
  heading.focus({ preventScroll: true });
};

Inside the component:

  const titleRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (titleRef.current) {
      focusTitleAfterNavigation(titleRef.current);
    }
  }, []);

  useEffect(() => {
    const pageTitle = titleRef.current?.textContent?.trim();
    if (pageTitle) {
      // eslint-disable-next-line functional/immutable-data
      document.title = getDocumentTitle(pageTitle);
    }
  });

  useEffect(
    () => () => {
      // eslint-disable-next-line functional/immutable-data
      document.title = defaultDocumentTitle;
    },
    []
  );
*/

/**
 * TitleBox element. It renders a Title (default variant is h1) and a subtitle (default variant is h5).
 * The title is also used as document title and announced after a navigation (see hooks/usePageTitle.ts).
 */
const TitleBox: React.FC<Props> = ({
  title,
  titleButton,
  subTitle,
  mbTitle = 2,
  propsTitle,
  mtGrid,
  mbSubTitle,
  variantTitle = 'h4',
  componentTitle = 'h1',
  variantSubTitle = 'h5',
  sx,
  children,
}) => {
  // document title and announcement after a navigation: see hooks/usePageTitle.ts
  const titleRef = usePageTitle();

  return (
    <Grid id="page-header-container" container mt={mtGrid} sx={sx}>
      {title && (
        <Grid id="item" item xs={12} mb={mbTitle} {...propsTitle}>
          <Typography
            ref={titleRef}
            id={`${title}-page`}
            data-testid="titleBox"
            role="heading"
            variant={variantTitle}
            component={componentTitle}
            display="inline-block"
            sx={{ verticalAlign: 'middle', overflowWrap: 'anywhere' }}
          >
            {title}
          </Typography>
          {titleButton}
        </Grid>
      )}
      {subTitle && (
        <Grid item xs={12} mb={mbSubTitle}>
          <Typography
            id="subtitle-page"
            variant={variantSubTitle}
            sx={{ fontSize: '18px' }}
            component={typeof subTitle !== 'string' ? 'div' : 'p'}
          >
            {subTitle}
          </Typography>
        </Grid>
      )}
      {children && (
        <Grid item xs={12}>
          <Typography sx={{ fontSize: '18px' }}>{children}</Typography>
        </Grid>
      )}
    </Grid>
  );
};

export default TitleBox;
