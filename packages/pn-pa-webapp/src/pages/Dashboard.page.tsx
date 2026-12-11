import { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

import { Box } from '@mui/material';
import {
  A11yMessage,
  ApiErrorWrapper,
  AppResponse,
  AppResponsePublisher,
  CustomPagination,
  PaginationData,
  TitleBox,
  calculatePages,
  useEventEmitter,
  useIsMobile,
} from '@pagopa-pn/pn-commons';
import { MIAlert, MIButton } from '@pagopa/mui-italia';

import DesktopNotifications from '../components/Notifications/DesktopNotifications';
import FilterNotifications from '../components/Notifications/FilterNotifications';
import MobileNotifications from '../components/Notifications/MobileNotifications';
import NotificationSettingsDrawer from '../components/Notifications/NotificationSettingsDrawer';
import { NotificationsGenericErrorState } from '../components/Notifications/NotificationsEmptyState';
import { PAEventsType } from '../models/PAEventsType';
import * as routes from '../navigation/routes.const';
import { authSelectors } from '../redux/auth/reducers';
import { DASHBOARD_ACTIONS, getSentNotifications } from '../redux/dashboard/actions';
import { setPagination } from '../redux/dashboard/reducers';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { RootState } from '../redux/store';
import { getConfiguration } from '../services/configuration.service';
import { ServerResponseErrorCode } from '../utility/AppError/types';
import PAEventStrategyFactory from '../utility/MixpanelUtils/PAEventStrategyFactory';

const Dashboard = () => {
  const dispatch = useAppDispatch();
  const notifications = useAppSelector((state: RootState) => state.dashboardState.notifications);
  const filters = useAppSelector((state: RootState) => state.dashboardState.filters);
  const sort = useAppSelector((state: RootState) => state.dashboardState.sort);
  const pagination = useAppSelector((state: RootState) => state.dashboardState.pagination);
  const loading = useAppSelector((state: RootState) => state.appState.loading.result);
  const isSupportUser = useAppSelector(authSelectors.selectIsSupportUser);
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  const isSmallScreen = useIsMobile('sm');
  const { t } = useTranslation(['notifiche']);
  const { publishEvent } = useEventEmitter<A11yMessage>('a11y-message');

  const [hasTimeoutError, setHasTimeoutError] = useState(false);
  // back end return at most the next three pages
  // we have flag moreResult to check if there are more pages
  // the minum number of pages, to have ellipsis in the paginator, is 8
  const totalElements =
    pagination.size *
    (pagination.moreResult
      ? pagination.nextPagesKey.length + 5
      : pagination.nextPagesKey.length + 1);
  const pagesToShow: Array<number> = calculatePages(
    pagination.size,
    totalElements,
    Math.min(pagination.nextPagesKey.length + 1, 3),
    pagination.page + 1
  );

  const { IS_MANUAL_SEND_ENABLED } = getConfiguration();

  const filterNotificationsRef = useRef<{ filtersApplied: boolean; cleanFilters: () => void }>({
    filtersApplied: false,
    cleanFilters: () => void 0,
  });

  const filtersApplied = filterNotificationsRef.current?.filtersApplied;
  const cleanFilters = filterNotificationsRef.current?.cleanFilters;
  const showFilters = notifications.length > 0 || filtersApplied;

  // Pagination handlers
  const handleChangePage = (paginationData: PaginationData) => {
    dispatch(setPagination({ size: paginationData.size, page: paginationData.page }));
  };

  // route to Manual Send
  const handleRouteManualSend = () => {
    PAEventStrategyFactory.triggerEvent(PAEventsType.SEND_PA_NEW_NOTIFICATION);
    navigate(routes.NUOVA_NOTIFICA);
  };

  // route to API keys
  const handleRouteApiKeys = () => {
    navigate(routes.API_KEYS);
  };

  const getTitleButtonContent = () => {
    if (isSupportUser) {
      return undefined;
    }

    return IS_MANUAL_SEND_ENABLED ? (
      <Box
        display="flex"
        sx={{
          flexDirection: { xs: 'column-reverse', sm: 'row' },
          gap: { xs: 2, sm: 5 },
          width: { xs: '100%', sm: 'auto' },
          mt: { xs: 3 },
        }}
      >
        <NotificationSettingsDrawer />
        <MIButton
          id="new-notification-btn"
          variant="contained"
          onClick={handleRouteManualSend}
          data-testid="newNotificationBtn"
        >
          {t('new-notification-button')}
        </MIButton>
      </Box>
    ) : (
      <MIAlert
        severity="warning"
        action={{
          label: t('manual-send-disabled-action'),
          onClick: () => navigate(routes.APP_STATUS),
        }}
      >
        {t('manual-send-disabled-message')}
      </MIAlert>
    );
  };

  const fetchNotifications = useCallback(() => {
    const params = {
      ...filters,
      size: pagination.size,
      nextPagesKey:
        pagination.page === 0 ? undefined : pagination.nextPagesKey[pagination.page - 1],
    };

    dispatch(getSentNotifications(params))
      .unwrap()
      .then((data) => {
        setHasTimeoutError(false);

        PAEventStrategyFactory.triggerEvent(PAEventsType.SEND_PA_HAS_NOTIFICATIONS, {
          value: data.resultsPage.length > 0,
        });

        PAEventStrategyFactory.triggerEvent(PAEventsType.SEND_PA_NOTIFICATIONS, {
          notifications: data.resultsPage,
          pageNumber: pagination.page,
        });
      })
      .catch(() => {});
  }, [filters, pagination.size, pagination.page, sort]);

  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications]);

  const handleTimeoutError = useCallback((responseError: AppResponse) => {
    const error = responseError.errors ? responseError.errors[0] : null;
    if (error?.code === ServerResponseErrorCode.PN_DELIVERY_TIMEOUT) {
      setHasTimeoutError(true);
      return false;
    }
    return true;
  }, []);

  useEffect(() => {
    AppResponsePublisher.error.subscribe(
      DASHBOARD_ACTIONS.GET_SENT_NOTIFICATIONS,
      handleTimeoutError
    );

    return () => {
      AppResponsePublisher.error.unsubscribe(
        DASHBOARD_ACTIONS.GET_SENT_NOTIFICATIONS,
        handleTimeoutError
      );
    };
  }, [handleTimeoutError]);

  // Search shown when the page is opened, or last search announced: the result is announced
  // only when the user changes filters, sorting or page, because when the page is opened
  // the screen reader already reads the page title and the two messages would overlap
  const searchKey = JSON.stringify({ filters, sort, page: pagination.page, size: pagination.size });
  const announcedSearchKey = useRef(searchKey);

  // Announce every time loading goes from true -> false after a new search
  useEffect(() => {
    if (loading) {
      return;
    }
    if (searchKey === announcedSearchKey.current) {
      return;
    }

    const msg =
      notifications.length > 0
        ? t('filters.loading_completed_with_results')
        : t('filters.loading_completed_no_results');

    const timeoutId = setTimeout(() => {
      // the search is saved only when the message is published: if the timeout is cleared
      // because the search changed again, the new result is still announced
      // eslint-disable-next-line functional/immutable-data
      announcedSearchKey.current = searchKey;
      publishEvent({ message: msg });
    }, 800);

    return () => clearTimeout(timeoutId);
  }, [loading, notifications.length]);

  return (
    <Box p={3}>
      <TitleBox
        title={t('title')}
        variantTitle="h4"
        variantSubTitle="body2"
        mbTitle={1}
        propsTitle={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 3,
        }}
        titleButton={!isSmallScreen ? getTitleButtonContent() : undefined}
        subTitle={t('subtitle')}
      />

      {isSmallScreen && getTitleButtonContent()}

      {showFilters && (
        <Box sx={{ mb: { xs: 0, lg: 3 } }}>
          <FilterNotifications ref={filterNotificationsRef} showFilters />
        </Box>
      )}

      <ApiErrorWrapper
        apiId={DASHBOARD_ACTIONS.GET_SENT_NOTIFICATIONS}
        reloadAction={fetchNotifications}
        mt={3}
        customErrorComponent={<NotificationsGenericErrorState onRetry={fetchNotifications} />}
      >
        {isMobile ? (
          <MobileNotifications
            notifications={notifications}
            // onChangeSorting={handleChangeSorting} // Riabilitare con la issue PN-1124
            onManualSend={handleRouteManualSend}
            onApiKeys={handleRouteApiKeys}
            filtersApplied={filtersApplied}
            onCleanFilters={cleanFilters}
            hasTimeoutError={hasTimeoutError}
            loading={loading}
            onRetry={fetchNotifications}
          />
        ) : (
          <DesktopNotifications
            notifications={notifications}
            // onChangeSorting={handleChangeSorting} // Riabilitare con la issue PN-1124
            onManualSend={handleRouteManualSend}
            onApiKeys={handleRouteApiKeys}
            filtersApplied={filtersApplied}
            onCleanFilters={cleanFilters}
            hasTimeoutError={hasTimeoutError}
            loading={loading}
            onRetry={fetchNotifications}
          />
        )}
        {notifications.length > 0 && !hasTimeoutError && (
          <CustomPagination
            paginationData={{
              size: pagination.size,
              page: pagination.page,
              totalElements,
            }}
            onPageRequest={handleChangePage}
            pagesToShow={pagesToShow}
          />
        )}
      </ApiErrorWrapper>
    </Box>
  );
};

export default Dashboard;
