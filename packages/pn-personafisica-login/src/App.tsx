import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { Box } from '@mui/material';
import {
  APP_VERSION,
  PageTitleAnnouncer,
  initLocalization,
  initLocalizationExists,
  useMultiEvent,
  useTracking,
} from '@pagopa-pn/pn-commons';

import Router from './navigation/routes';
import { getConfiguration } from './services/configuration.service';

const App = () => {
  const configuration = useMemo(() => getConfiguration(), []);

  useTracking(configuration.MIXPANEL_TOKEN, process.env.NODE_ENV);

  const [clickVersion] = useMultiEvent({
    callback: () => console.log(`v${APP_VERSION}`),
  });

  const { i18n } = useTranslation(['common']);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    if (!isInitialized) {
      setIsInitialized(true);
      // init localization
      initLocalization((namespace, path, data) => i18n.t(path, { ns: namespace, ...data }));
      initLocalizationExists((namespace, path) => i18n.exists(path, { ns: namespace }));
    }
  }, [isInitialized]);

  return isInitialized ? (
    <>
      <PageTitleAnnouncer />
      <Router />
      <Box onClick={clickVersion} sx={{ height: '5px', background: 'white' }}></Box>
    </>
  ) : (
    <div />
  );
};

export default App;
