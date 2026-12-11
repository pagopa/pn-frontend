import { useSelector } from 'react-redux';

import { CircularProgress, Modal } from '@mui/material';
import { Box } from '@mui/system';

import { appStateSelectors } from '../../redux/slices/appStateSlice';
import { getLocalizedOrDefaultLabel } from '../../utility/localization.utility';

export function LoadingOverlay() {
  const loading = useSelector(appStateSelectors.selectLoading);

  return (
    <Modal
      open={loading}
      sx={{ outline: 0 }}
      data-testid="loading-spinner"
      aria-live="polite"
      aria-busy={loading}
    >
      {/*
        The modal moves the focus to this element while the page is loading (e.g. when a document
        is downloaded), so it must be announced by screen readers as a loading indicator with a
        name, not as an empty element. When the loading ends the modal gives the focus back
        to the element that had it before.
      */}
      <Box
        role="progressbar"
        aria-label={getLocalizedOrDefaultLabel('common', 'loading', 'Caricamento in corso')}
        sx={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          width: '100px',
          outline: 0,
        }}
      >
        {/* only visual: the loading indicator for screen readers is the element above */}
        <CircularProgress id="spinner-loading" aria-hidden sx={{ color: 'white' }} />
      </Box>
    </Modal>
  );
}
