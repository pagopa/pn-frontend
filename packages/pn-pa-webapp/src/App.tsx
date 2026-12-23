import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router-dom';

import OperationalStatusIcon from '@mui/icons-material/CheckCircleRounded';
import NonOperationalStatusIcon from '@mui/icons-material/ErrorRounded';
import UnknownStatusIcon from '@mui/icons-material/HelpOutlineRounded';
import CommunicationsIcon from '@mui/icons-material/MailOutline';
import NotificationsIcon from '@mui/icons-material/MarkEmailReadOutlined';
import ApiKeyIcon from '@mui/icons-material/VpnKeyOutlined';
import { Box, DialogTitle } from '@mui/material';
import {
  A11yMessageAnnouncer,
  APP_VERSION,
  AppCurrentStatus,
  AppMessage,
  AppResponse,
  AppResponseError,
  AppResponseMessage,
  ConsentUser,
  Layout,
  LoadingOverlay,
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
import { LinkType, MIButton, ProductEntity } from '@pagopa/mui-italia';

import { PAEventsType } from './models/PAEventsType';
import { getCurrentEventTypePage, goToSelfcareLogout } from './navigation/navigation.utility';
import Router from './navigation/routes';
import * as routes from './navigation/routes.const';
import { getCurrentAppStatus } from './redux/appStatus/actions';
import {
  apiLogout,
  getAdditionalLanguages,
  getInstitutions,
  getProductsOfInstitution,
} from './redux/auth/actions';
import { authSelectors, resetState } from './redux/auth/reducers';
import { useAppDispatch, useAppSelector } from './redux/hooks';
import { RootState } from './redux/store';
import { getConfiguration } from './services/configuration.service';
import { PAAppErrorFactory } from './utility/AppError/PAAppErrorFactory';
import PAEventStrategyFactory from './utility/MixpanelUtils/PAEventStrategyFactory';
import { getMenuItems } from './utility/role.utility';

// ATTENTION - a similar logic to choose the icon and its color is implemented in AppStatusBar (in pn-commons)
const getStatusIconCallback = (currentStatus: AppCurrentStatus | undefined) => () => {
  if (!currentStatus) {
    return <UnknownStatusIcon />;
  }

  return currentStatus.appIsFullyOperative ? (
    <OperationalStatusIcon sx={{ color: 'success.main' }} />
  ) : (
    <NonOperationalStatusIcon sx={{ color: 'error.main' }} />
  );
};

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
      errorFactoryManager.factory = new PAAppErrorFactory((path, ns, params) =>
        i18n.t(path, { ns, ...params })
      );
    }
  }, [isInitialized]);

  return isInitialized ? <ActualApp /> : <div />;
};

type ShowSideMenuParams = {
  isPrivacyPage: boolean;
  isSupportUser: boolean;
  sessionToken?: string;
  tosConsent?: ConsentUser;
  privacyConsent?: ConsentUser;
};

const canShowSideMenu = ({
  sessionToken,
  tosConsent,
  privacyConsent,
  isPrivacyPage,
  isSupportUser,
}: ShowSideMenuParams): boolean => {
  if (!sessionToken || isPrivacyPage) {
    return false;
  }

  if (isSupportUser) {
    return true;
  }

  return !!(tosConsent?.accepted && privacyConsent?.accepted);
};

const ActualApp = () => {
  const loggedUser = useAppSelector((state: RootState) => state.userState.user);
  const loggedUserOrganizationParty = loggedUser.organization;
  // TODO check if it can exist more than one role on user
  const role = loggedUserOrganizationParty?.roles[0];
  const idOrganization = loggedUserOrganizationParty?.id;
  const [openModal, setOpenModal] = useState(false);
  const { tosConsent, privacyConsent } = useAppSelector((state: RootState) => state.userState);
  const currentStatus = useAppSelector((state: RootState) => state.appStatus.currentStatus);
  const {
    SELFCARE_BASE_URL,
    SELFCARE_SEND_PROD_ID,
    IS_STATISTICS_ENABLED,
    ACCESSIBILITY_LINK,
    SERCQ_SERVICE_STATEMENT_LINK,
  } = getConfiguration();
  const products = useAppSelector((state: RootState) => state.userState.productsOfInstitution);
  const institutions = useAppSelector((state: RootState) => state.userState.institutions);
  const lastError = useAppSelector((state: RootState) => state.appState.lastError);
  const isSupportUser = useAppSelector(authSelectors.selectIsSupportUser);
  const dispatch = useAppDispatch();
  const { t, i18n } = useTranslation(['common', 'notifiche']);

  const reservedArea: ProductEntity = {
    id: 'selfcare',
    title: t('header.reserved-area'),
    productUrl: `${SELFCARE_BASE_URL}/dashboard/${idOrganization}?lang=${i18n.language}`,
    linkType: 'external',
  };

  const productsList =
    products.length > 0
      ? [
          reservedArea,
          ...products.map((product) => ({
            ...product,
            productUrl: `${product.productUrl}&lang=${i18n.language}`,
          })),
        ]
      : [
          reservedArea,
          {
            id: '0',
            title: t('header.notification-platform'),
            productUrl: '',
            linkType: 'internal' as LinkType,
          },
        ];

  const productId = products.length > 0 ? SELFCARE_SEND_PROD_ID : '0';
  const institutionsList = institutions
    .filter((institution) => !isSupportUser || institution.id === idOrganization)
    .map((institution) => ({
      ...institution,
      productRole: t(`roles.${institution.productRole}`),
    }));

  const sessionToken = loggedUser.sessionToken;

  const configuration = useMemo(() => getConfiguration(), []);

  const menuItems = useMemo(() => {
    const notificationMenuItems: Array<SideMenuItem> = [
      {
        label: t('menu.notifications'),
        route: routes.DASHBOARD,
      },
    ];

    if (IS_STATISTICS_ENABLED) {
      // eslint-disable-next-line functional/immutable-data
      notificationMenuItems.push({
        label: t('menu.statistics'),
        route: routes.STATISTICHE,
      });
    }
    
    const communicationMenuItems: Array<SideMenuItem> = [
      {
        label: t('menu.campaigns'),
        route: routes.CAMPAIGNS,
      },
    ];

    const basicMenuItems: Array<SideMenuItem> = [
      {
        label: t('menu.notifications-send'),
        icon: NotificationsIcon,
        route: routes.DASHBOARD,
        children: notificationMenuItems,
        notSelectable: notificationMenuItems.length > 0,
        additionalRoutes: [routes.STATISTICHE],
      },
      {
        label: t('menu.communications'),
        icon: CommunicationsIcon,
        route: routes.CAMPAIGNS,
        children: communicationMenuItems,
        notSelectable: communicationMenuItems.length > 0,
      },
      /**
       * Refers to PN-1741
       * Commented out because beyond MVP scope
       *
       * LINKED TO:
       * - "<Route path={routes.API_KEYS}.../>" in packages/pn-pa-webapp/src/navigation/routes.tsx
       * - BasicMenuItems in packages/pn-pa-webapp/src/utility/__TEST__/role.utilitytest.ts
       */
      { label: t('menu.api-key'), icon: ApiKeyIcon, route: routes.API_KEYS },
      {
        label: t('menu.app-status'),
        icon: getStatusIconCallback(currentStatus),
        route: routes.APP_STATUS,
      },
    ];

    // As the basicMenuItems definition now accesses the MUI theme and the Redux store,
    // it would be cumbersome to include it in a "raw" (i.e. not linked to React) function.
    // I preferred to define the basicMenuItems in the App React component,
    // and pass them to the getMenuItems function, which just decides whether to include the selfCareItems or not.
    // In turn, as basicMenuItems is defined in the React component, the definition can also access
    // the i18n mechanism, so that is no longer needed to localize the labels afterwards.
    // -------------------------------
    // Carlos Lombardi, 2022.11.08
    // -------------------------------

    const items = { ...getMenuItems(basicMenuItems, idOrganization, i18n.language, role?.role) };

    if (items.selfCareItems) {
      /* eslint-disable-next-line functional/immutable-data */
      items.selfCareItems = items.selfCareItems.map((item) => ({ ...item, label: t(item.label) }));
    }
    return items;
  }, [role, idOrganization, currentStatus, i18n.language]);

  const jwtUser = useMemo(
    () => ({
      id: loggedUser.fiscal_number ?? loggedUser.uid,
      name: loggedUser.name,
      surname: loggedUser.family_name,
    }),
    [loggedUser]
  );

  useTracking(configuration.MIXPANEL_TOKEN, process.env.NODE_ENV);

  useEffect(() => {
    if (!sessionToken) {
      return;
    }

    void dispatch(getCurrentAppStatus());
    void dispatch(getInstitutions());

    if (!isSupportUser) {
      void dispatch(getAdditionalLanguages());
    }

    if (idOrganization) {
      void dispatch(getProductsOfInstitution());
    }
  }, [sessionToken, getCurrentAppStatus, idOrganization, isSupportUser]);

  const { pathname } = useLocation();
  const path = pathname.split('/');
  const isPrivacyPage = path[1] === 'privacy-tos';

  const handleLogout = () => {
    setOpenModal(true);
  };

  const handleAssistanceClick = () => {
    const url = addParamToUrl(
      `${SELFCARE_BASE_URL}/assistenza?productId=${productId}`,
      'data',
      JSON.stringify(lastError)
    );
    /* eslint-disable-next-line functional/immutable-data */
    window.location.href = sessionToken ? url : `mailto:${configuration.PAGOPA_HELP_EMAIL}`;
  };

  const handleEventTrackingToastErrorMessages = (
    error: AppResponseError,
    response: AppResponse
  ) => {
    PAEventStrategyFactory.triggerEvent(PAEventsType.SEND_PA_TOAST_ERROR, {
      error,
      response,
      pageName: getCurrentEventTypePage(pathname),
    });
  };

  const changeLanguageHandler = async (langCode: string) => {
    await i18n.changeLanguage(langCode);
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

  const confirmLogout = () =>
    performLogout({
      sessionToken: loggedUser.sessionToken,
      exp: loggedUser.desired_exp,
      callLogoutApi: (token) => dispatch(apiLogout(token)),
      onLogoutCompleted: () => {
        dispatch(resetState());
        goToSelfcareLogout(isSupportUser);
        setOpenModal(false);
      },
    });

  return (
    <>
      <PageTitleAnnouncer />
      <ResponseEventDispatcher />
      <Layout
        showHeader={!isPrivacyPage}
        showFooter={!isPrivacyPage}
        onExitAction={handleLogout}
        sideMenu={
          role &&
          menuItems && (
            <SideMenu menuItems={menuItems.menuItems} selfCareItems={menuItems.selfCareItems} />
          )
        }
        showSideMenu={canShowSideMenu({
          sessionToken,
          tosConsent,
          privacyConsent,
          isPrivacyPage,
          isSupportUser,
        })}
        productsList={productsList}
        productId={productId}
        partyId={idOrganization}
        partyList={institutionsList}
        loggedUser={jwtUser}
        currentLanguage={i18n.language}
        onLanguageChanged={changeLanguageHandler}
        enableAssistanceButton={!isSupportUser}
        onAssistanceClick={handleAssistanceClick}
        isLogged={!!sessionToken}
        accessibilityLink={ACCESSIBILITY_LINK}
        chipLabel={isSupportUser ? t('header.support') : undefined}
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

        <A11yMessageAnnouncer />
        <AppMessage />
        <AppResponseMessage
          eventTrackingToastErrorMessages={handleEventTrackingToastErrorMessages}
        />
        <LoadingOverlay />
        <Router />
      </Layout>
      <Box onClick={clickVersion} sx={{ height: '5px', background: 'white' }}></Box>
    </>
  );
};
export default App;
