import { ErrorInfo, useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate } from 'react-router-dom';

import AltRouteRoundedIcon from '@mui/icons-material/AltRouteRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import ErrorRoundedIcon from '@mui/icons-material/ErrorRounded';
import HelpRoundedIcon from '@mui/icons-material/HelpRounded';
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded';
import MailOutlineRoundedIcon from '@mui/icons-material/MailOutlineRounded';
import MarkunreadMailboxRoundedIcon from '@mui/icons-material/MarkunreadMailboxRounded';
import SettingsRoundedIcon from '@mui/icons-material/SettingsRounded';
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
  SideMenuItem,
  addParamToUrl,
  appStateActions,
  errorFactoryManager,
  initLocalization,
  initLocalizationExists,
  performLogout,
  useMultiEvent,
  useTracking,
} from '@pagopa-pn/pn-commons';
import { MIButton, ProductEntity } from '@pagopa/mui-italia';

import SideMenuBanner from './components/SideMenuBanner/SideMenuBanner';
import { PFEventsType } from './models/PFEventsType';
import { getCurrentEventTypePage, goToLoginPortal } from './navigation/navigation.utility';
import Router from './navigation/routes';
import * as routes from './navigation/routes.const';
import { getCurrentAppStatus } from './redux/appStatus/actions';
import { apiLogout } from './redux/auth/actions';
import { resetState as resetUserState } from './redux/auth/reducers';
import { useAppDispatch, useAppSelector } from './redux/hooks';
import { getSidemenuInformation } from './redux/sidemenu/actions';
import { resetState as resetGeneralState } from './redux/sidemenu/reducers';
import { RootState } from './redux/store';
import { getConfiguration } from './services/configuration.service';
import { PFAppErrorFactory } from './utility/AppError/PFAppErrorFactory';
import PFEventStrategyFactory from './utility/MixpanelUtils/PFEventStrategyFactory';
import showLayoutParts from './utility/layout.utility';

// TODO: get products list from be (?)
const productsList: Array<ProductEntity> = [
  {
    id: '0',
    title: `SEND - Servizio Notifiche Digitali`,
    productUrl: '',
    linkType: 'internal',
  },
];

// Cfr. PN-6096
// --------------------
// The i18n initialization must execute before the *first* time anything is actually rendered.
// Otherwise, if a component is rendered before the i18n initialization is actually executed,
// won't be able to access to the actual translations.
// E.g. if a user types the URL with the path /non-accessbile, the App component runs just once.
// In "normal" cases, the SessionGuard initialization forces App to render more than one
// and therefore to make i18n to be initialized by the time something actually renders.
// ----------------------------------------
// Carlos Lombardi, 2023.05.26
// ----------------------------------------
const App = () => {
  const dispatch = useAppDispatch();
  const { t, i18n } = useTranslation('common');
  const [isInitialized, setIsInitialized] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const loggedUser = useAppSelector((state: RootState) => state.userState.user);
  const lastError = useAppSelector((state: RootState) => state.appState.lastError);
  const { tosConsent, fetchedTos, privacyConsent, fetchedPrivacy } = useAppSelector(
    (state: RootState) => state.userState
  );
  const { pendingDelegators, delegators, hasNewNotifications } = useAppSelector(
    (state: RootState) => state.generalInfoState
  );
  const currentStatus = useAppSelector((state: RootState) => state.appStatus.currentStatus);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { MIXPANEL_TOKEN, PAGOPA_HELP_EMAIL, ACCESSIBILITY_LINK, SERCQ_SERVICE_STATEMENT_LINK } =
    getConfiguration();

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

  const [showHeader, showFooter, showSideMenu, showHeaderProduct, showAssistanceButton] = useMemo(
    () =>
      showLayoutParts(
        pathname,
        !!sessionToken,
        tosConsent && tosConsent.accepted && fetchedTos,
        privacyConsent && privacyConsent.accepted && fetchedPrivacy
      ),
    [pathname, sessionToken, tosConsent, fetchedTos, privacyConsent, fetchedPrivacy]
  );

  const userActions = useMemo(() => {
    const profiloAction = {
      id: 'profile',
      label: t('menu.profilo'),
      onClick: () => {
        PFEventStrategyFactory.triggerEvent(PFEventsType.SEND_VIEW_PROFILE, {
          source: 'user_menu',
        });
        navigate(routes.PROFILO);
      },
      icon: <SettingsRoundedIcon fontSize="small" color="inherit" />,
    };
    const logoutAction = {
      id: 'logout',
      label: t('header.logout'),
      onClick: () => handleUserLogout(),
      icon: <LogoutRoundedIcon fontSize="small" color="inherit" />,
    };
    return tosConsent && tosConsent.accepted && privacyConsent && privacyConsent.accepted
      ? [profiloAction, logoutAction]
      : [logoutAction];
  }, [tosConsent, privacyConsent, i18n.language]);

  useTracking(MIXPANEL_TOKEN, process.env.NODE_ENV);

  const mapDelegatorSideMenuItem = (): Array<SideMenuItem> | undefined => {
    // Implementazione esplorativa su come potrebbe gestire l'errore dell'API
    // che restituisce i delegators per il sideMenu.
    //
    // attenzione - per far funzionare questo si deve cambiare dove dice
    //     sideMenuDelegators.length > 0,  deve cambiarsi per ... > 1
    // si deve anche abilitare la gestione errori nell'action di getSidemenuInformation
    //
    // if (hasApiErrors(SIDEMENU_ACTIONS.GET_SIDEMENU_INFORMATION)) {
    //   return [{
    //     label: "Qualcuno/a ha delegato su di te?",
    //     route: "",
    //     action: () => dispatch(getSidemenuInformation()),
    //   }];
    // } else
    if (delegators.length > 0) {
      const myNotifications = {
        label: t('menu.notifiche-utente'),
        route: routes.NOTIFICHE,
        additionalRoutes: [routes.COMUNICAZIONE],
        dotNotification: hasNewNotifications,
      };
      const mappedDelegators = delegators.map((delegator) => ({
        label:
          'delegator' in delegator && delegator.delegator
            ? t('menu.notifiche-delegato', { delegator: delegator.delegator.displayName })
            : 'No Name Found',
        route:
          'delegator' in delegator && delegator.delegator
            ? routes.GET_NOTIFICHE_DELEGATO_PATH(delegator.mandateId)
            : '*',
      }));
      return [myNotifications, ...mappedDelegators];
    } else {
      return undefined;
    }
  };

  const sideMenuDelegators = mapDelegatorSideMenuItem();

  // TODO spostare questo in un file di utility
  const menuItems: Array<SideMenuItem> = [
    {
      label: t('menu.notifiche'),
      icon: MailOutlineRoundedIcon,
      route: routes.NOTIFICHE,
      additionalRoutes: [routes.COMUNICAZIONE],
      children: sideMenuDelegators,
      notSelectable: sideMenuDelegators && sideMenuDelegators.length > 0,
      dotNotification: hasNewNotifications,
    },
    { label: t('menu.contacts'), icon: MarkunreadMailboxRoundedIcon, route: routes.RECAPITI },
    {
      label: t('menu.deleghe'),
      icon: AltRouteRoundedIcon,
      route: routes.DELEGHE,
      rightBadgeNotification: pendingDelegators ? pendingDelegators : undefined,
    },
    {
      label: t('menu.app-status'),
      // ATTENTION - a similar logic to choose the icon and its color is implemented in AppStatusBar (in pn-commons)
      icon: () =>
        currentStatus ? (
          currentStatus.appIsFullyOperative ? (
            <CheckCircleRoundedIcon sx={{ color: 'success.main' }} />
          ) : (
            <ErrorRoundedIcon sx={{ color: 'error.main' }} />
          )
        ) : (
          <HelpRoundedIcon />
        ),
      route: routes.APP_STATUS,
    },
  ];

  const changeLanguageHandler = async (langCode: string) => {
    await i18n.changeLanguage(langCode);
  };

  const handleAssistanceClick = () => {
    // if user is logged in, we redirect to support page
    // otherwise, we open the email provider
    if (sessionToken) {
      const url = addParamToUrl(routes.SUPPORT, 'data', JSON.stringify(lastError));
      navigate(url);
      return;
    }
    /* eslint-disable-next-line functional/immutable-data */
    window.location.href = `mailto:${PAGOPA_HELP_EMAIL}`;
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
    setOpenModal(true);
  };

  const handleEventTrackingCallbackAppCrash = (e: Error, eInfo: ErrorInfo) => {
    PFEventStrategyFactory.triggerEvent(PFEventsType.SEND_GENERIC_ERROR, {
      reason: { error: e, errorInfo: eInfo },
    });
  };

  const handleEventTrackingCallbackRefreshPage = () => {
    const pageType = getCurrentEventTypePage(pathname);
    if (pageType) {
      PFEventStrategyFactory.triggerEvent(PFEventsType.SEND_REFRESH_PAGE, { page: pageType });
    }
  };

  const handleEventTrackingToastErrorMessages = (
    error: AppResponseError,
    response: AppResponse
  ) => {
    const { traceId, status, action } = response;

    PFEventStrategyFactory.triggerEvent(PFEventsType.SEND_TOAST_ERROR, {
      reason: error.code,
      traceId,
      page_name: getCurrentEventTypePage(pathname),
      message: error.message,
      httpStatusCode: status,
      action,
    });
  };

  const confirmLogout = () =>
    performLogout({
      sessionToken: loggedUser.sessionToken,
      exp: loggedUser.exp,
      callLogoutApi: (token) => dispatch(apiLogout(token)),
      onLogoutCompleted: () => {
        dispatch(resetUserState());
        dispatch(resetGeneralState());
        goToLoginPortal();
        setOpenModal(false);
      },
    });

  useEffect(() => {
    if (sessionToken !== '') {
      void dispatch(getSidemenuInformation());
      void dispatch(getCurrentAppStatus());
    }
  }, [sessionToken]);

  useEffect(() => {
    if (!isInitialized) {
      setIsInitialized(true);
      // init localization
      initLocalization((namespace, path, data) => i18n.t(path, { ns: namespace, ...data }));
      initLocalizationExists((namespace, path) => i18n.exists(path, { ns: namespace }));
      // eslint-disable-next-line functional/immutable-data
      errorFactoryManager.factory = new PFAppErrorFactory((path, ns) => i18n.t(path, { ns }));
    }
  }, [isInitialized]);

  useEffect(() => {
    PFEventStrategyFactory.triggerEvent(PFEventsType.SEND_LANGUAGE, {
      language: i18n.resolvedLanguage ?? i18n.language,
    });
  }, [i18n.language]);

  if (!isInitialized) {
    return <div></div>;
  }

  return (
    <>
      <PageTitleAnnouncer />
      <ResponseEventDispatcher />
      <Layout
        showHeader={showHeader}
        showFooter={showFooter}
        sideMenu={<SideMenu menuItems={menuItems} feedbackBanner={<SideMenuBanner />} />}
        showSideMenu={showSideMenu}
        productsList={productsList}
        showHeaderProduct={showHeaderProduct}
        loggedUser={jwtUser}
        enableUserDropdown
        userActions={userActions}
        currentLanguage={i18n.language}
        onLanguageChanged={changeLanguageHandler}
        onAssistanceClick={handleAssistanceClick}
        isLogged={!!sessionToken}
        hasTermsOfService={true}
        eventTrackingCallbackAppCrash={handleEventTrackingCallbackAppCrash}
        eventTrackingCallbackRefreshPage={handleEventTrackingCallbackRefreshPage}
        enableAssistanceButton={showAssistanceButton}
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
