import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router-dom';

import { Box, DialogTitle } from '@mui/material';
import {
  A11yMessageAnnouncer,
  APP_VERSION,
  AppMessage,
  AppResponse,
  AppResponseError,
  AppResponseMessage,
  Layout,
  PageTitleAnnouncer,
  PnDialog,
  PnDialogActions,
  ResponseEventDispatcher,
  SideMenu,
  addParamToUrl,
  appStateActions,
  errorFactoryManager,
  initLocalization,
  initLocalizationExists,
  performLogout,
  useHasPermissions,
  useMultiEvent,
  useTracking,
} from '@pagopa-pn/pn-commons';
import { MIButton, PartyEntity, ProductEntity } from '@pagopa/mui-italia';

import { useMenuItems } from './hooks/useMenuItems';
import { PGEventsType } from './models/PGEventsType';
import { PNRole } from './models/User';
import { getCurrentEventTypePage, goToLoginPortal } from './navigation/navigation.utility';
import Router from './navigation/routes';
import * as routes from './navigation/routes.const';
import { getCurrentAppStatus } from './redux/appStatus/actions';
import { apiLogout } from './redux/auth/actions';
import { resetState } from './redux/auth/reducers';
import { getDigitalAddresses } from './redux/contact/actions';
import { getReceivedNotifications } from './redux/dashboard/actions';
import { useAppDispatch, useAppSelector } from './redux/hooks';
import { getSidemenuInformation } from './redux/sidemenu/actions';
import { setHasNewNotifications } from './redux/sidemenu/reducers';
import { RootState } from './redux/store';
import { getConfiguration } from './services/configuration.service';
import { PGAppErrorFactory } from './utility/AppError/PGAppErrorFactory';
import PGEventStrategyFactory from './utility/MixpanelUtils/PGEventStrategyFactory';
import { mapUserToRole } from './utility/MixpanelUtils/mappers/superPropertyMappers';
import showLayoutParts from './utility/layout.utility';

// Cfr. PN-6096
// --------------------
// The i18n initialization must execute before the *first* time anything is actually rendered.
// Cfr. comment in packages/pn-personafisica-webapp/src/App.tsx
// --------------------
const App = () => {
  const { i18n } = useTranslation(['common', 'notifiche']);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    if (!isInitialized) {
      setIsInitialized(true);
      // init localization
      initLocalization((namespace, path, data) => i18n.t(path, { ns: namespace, ...data }));
      initLocalizationExists((namespace, path) => i18n.exists(path, { ns: namespace }));
      // eslint-disable-next-line functional/immutable-data
      errorFactoryManager.factory = new PGAppErrorFactory((path, ns) => i18n.t(path, { ns }));
    }
  }, [isInitialized]);

  useEffect(() => {
    PGEventStrategyFactory.triggerEvent(PGEventsType.SEND_LANGUAGE, {
      language: i18n.resolvedLanguage ?? i18n.language,
    });
  }, [i18n.language]);

  return isInitialized ? <ActualApp /> : <div />;
};

const runCallbackOnce = (callback: () => void): (() => void) => {
  // eslint-disable-next-line functional/no-let
  let called = false;

  return () => {
    if (!called) {
      called = true;
      callback();
    }
  };
};

// eslint-disable-next-line complexity
const ActualApp = () => {
  const {
    MIXPANEL_TOKEN,
    PAGOPA_HELP_EMAIL,
    SELFCARE_BASE_URL,
    SELFCARE_CDN_URL,
    ACCESSIBILITY_LINK,
    SERCQ_SERVICE_STATEMENT_LINK,
  } = getConfiguration();
  const dispatch = useAppDispatch();
  const { t, i18n } = useTranslation(['common', 'notifiche']);
  const [openModal, setOpenModal] = useState(false);
  const loggedUser = useAppSelector((state: RootState) => state.userState.user);
  const lastError = useAppSelector((state: RootState) => state.appState.lastError);
  const { tosConsent, fetchedTos, privacyConsent, fetchedPrivacy } = useAppSelector(
    (state: RootState) => state.userState
  );
  const { pathname } = useLocation();

  const sessionToken = loggedUser.sessionToken;
  const jwtUser = useMemo(
    () => ({
      id: loggedUser.fiscal_number,
      name: loggedUser.name,
      surname: loggedUser.family_name,
      mail: loggedUser.email,
    }),
    [loggedUser]
  );

  const [showSideMenu] = useMemo(
    () =>
      showLayoutParts(
        pathname,
        !!sessionToken,
        tosConsent && tosConsent.accepted && fetchedTos,
        privacyConsent && privacyConsent.accepted && fetchedPrivacy
      ),
    [pathname, sessionToken, tosConsent, fetchedTos, privacyConsent, fetchedPrivacy]
  );

  const organization = loggedUser.organization;
  const role = loggedUser.organization?.roles ? loggedUser.organization?.roles[0] : null;
  const userHasAdminPermissions = useHasPermissions(role ? [role.role] : [], [PNRole.ADMIN]);
  const { menuItems, selfCareMenuItems } = useMenuItems(userHasAdminPermissions);

  // TODO: get products list from be (?)
  const productsList: Array<ProductEntity> = useMemo(
    () => [
      {
        id: '1',
        title: t('header.product.organization-dashboard'),
        productUrl: routes.PROFILE(organization?.id, i18n.language),
        linkType: 'external',
      },
      {
        id: '0',
        title: t('header.product.notification-platform'),
        productUrl: '',
        linkType: 'internal',
      },
    ],
    [t, organization?.id, i18n.language]
  );

  useTracking(MIXPANEL_TOKEN, process.env.NODE_ENV);

  useEffect(() => {
    if (sessionToken !== '' && loggedUser.organization?.roles?.[0]?.role) {
      PGEventStrategyFactory.triggerEvent(PGEventsType.USER_ROLE, mapUserToRole(loggedUser));
    }
  }, [sessionToken, loggedUser.organization?.roles, loggedUser.hasGroup]);

  useEffect(() => {
    if (sessionToken !== '') {
      // this api call it is needed to populate the notification side menu dot
      // to avoid double api call (one here and another in the notification page) we have to do the call
      // only if the current page is the delegated page
      if (pathname !== routes.NOTIFICHE) {
        dispatch(
          getReceivedNotifications({
            size: 10,
            isDelegatedPage: false,
          })
        )
          .unwrap()
          .then((data) => {
            dispatch(
              setHasNewNotifications(
                data.resultsPage.some((notification) => notification.isNewNotification)
              )
            );
          })
          .catch(() => {});
      }

      if (userHasAdminPermissions) {
        void dispatch(getSidemenuInformation());
      }
      if (userHasAdminPermissions && !loggedUser.hasGroup) {
        void dispatch(getDigitalAddresses());
      }

      void dispatch(getCurrentAppStatus());
    }
  }, [sessionToken]);

  const partyList: Array<PartyEntity> = useMemo(
    () => [
      {
        id: '0',
        name: organization?.name,
        // productRole: role?.role,
        productRole: t(`roles.${role?.role}`),
        logoUrl: `${SELFCARE_CDN_URL}/institutions/${organization?.id}/logo.png`,
      },
    ],
    [role, organization, i18n.language]
  );

  const changeLanguageHandler = async (langCode: string) => {
    await i18n.changeLanguage(langCode);
  };

  const handleAssistanceClick = () => {
    const url = addParamToUrl(`${SELFCARE_BASE_URL}/assistenza`, 'data', JSON.stringify(lastError));

    const navigateToAssistance = runCallbackOnce(() => {
      /* eslint-disable-next-line functional/immutable-data */
      globalThis.location.href = sessionToken ? url : `mailto:${PAGOPA_HELP_EMAIL}`;
    });

    PGEventStrategyFactory.triggerEvent(PGEventsType.SEND_PG_HELP, undefined, {
      sendImmediately: true,
      callback: navigateToAssistance,
    });

    globalThis.setTimeout(navigateToAssistance, 1000);
  };

  const [clickVersion] = useMultiEvent({
    callback: () =>
      dispatch(
        appStateActions.addSuccess({
          title: 'Current version',
          message: `v${APP_VERSION}`,
        })
      ),
  });

  const handleUserLogout = () => {
    PGEventStrategyFactory.triggerEvent(PGEventsType.SEND_PG_EXIT);
    setOpenModal(true);
  };

  const handleEventTrackingToastErrorMessages = (
    error: AppResponseError,
    response: AppResponse
  ) => {
    PGEventStrategyFactory.triggerEvent(PGEventsType.SEND_PG_TOAST_ERROR, {
      error,
      response,
      pageName: getCurrentEventTypePage(pathname),
    });
  };

  const confirmLogout = () =>
    performLogout({
      sessionToken: loggedUser.sessionToken,
      exp: loggedUser.desired_exp,
      callLogoutApi: (token) => dispatch(apiLogout(token)),
      onLogoutCompleted: () => {
        dispatch(resetState());
        goToLoginPortal();
        setOpenModal(false);
      },
    });

  return (
    <>
      <PageTitleAnnouncer />
      <ResponseEventDispatcher />
      <Layout
        showHeader
        showFooter
        onExitAction={handleUserLogout}
        sideMenu={<SideMenu menuItems={menuItems} selfCareItems={selfCareMenuItems} />}
        showSideMenu={showSideMenu}
        productsList={productsList}
        productId={'0'}
        showHeaderProduct={
          tosConsent && tosConsent.accepted && privacyConsent && privacyConsent.accepted
        }
        loggedUser={jwtUser}
        currentLanguage={i18n.language}
        onLanguageChanged={changeLanguageHandler}
        onAssistanceClick={handleAssistanceClick}
        partyList={partyList}
        isLogged={!!sessionToken}
        hasTermsOfService={true}
        accessibilityLink={ACCESSIBILITY_LINK}
        sercqServiceStatementLink={SERCQ_SERVICE_STATEMENT_LINK}
      >
        <PnDialog open={openModal}>
          <DialogTitle sx={{ mb: 2 }}>{t('header.logout-message')}</DialogTitle>
          <PnDialogActions>
            <MIButton id="cancelButton" variant="outlined" onClick={() => setOpenModal(false)}>
              {t('button.annulla')}
            </MIButton>
            <MIButton data-testid="confirm-button" variant="contained" onClick={confirmLogout}>
              {t('header.logout')}
            </MIButton>
          </PnDialogActions>
        </PnDialog>
        {/* <AppMessage sessionRedirect={async () => await dispatch(logout())} /> */}
        <A11yMessageAnnouncer />
        <AppMessage />
        <AppResponseMessage
          eventTrackingToastErrorMessages={handleEventTrackingToastErrorMessages}
        />
        <Router />
      </Layout>
      <Box onClick={clickVersion} sx={{ height: '5px', background: 'white' }}></Box>
    </>
  );
};

export default App;
