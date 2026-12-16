import { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router-dom';

import { Box } from '@mui/material';
import {
  A11yMessage,
  ApiErrorWrapper,
  CustomPagination,
  NotificationColumnData,
  PaginationData,
  RecipientNotification,
  Sort,
  TitleBox,
  calculatePages,
  useEventEmitter,
  useIsMobile,
} from '@pagopa-pn/pn-commons';

import DomicileBanner from '../components/DomicileBanner/DomicileBanner';
import LoadingPageWrapper from '../components/LoadingPageWrapper/LoadingPageWrapper';
import DesktopNotifications from '../components/Notifications/DesktopNotifications';
import FilterNotifications from '../components/Notifications/FilterNotifications';
import MobileNotifications from '../components/Notifications/MobileNotifications';
import { PFEventsType } from '../models/PFEventsType';
import { ContactSource } from '../models/contacts';
import { DASHBOARD_ACTIONS, getReceivedNotifications } from '../redux/dashboard/actions';
import {
  setFirstSearch,
  setMandateId,
  setPagination,
  setSorting,
} from '../redux/dashboard/reducers';
import { Delegator } from '../redux/delegation/types';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { setHasNewNotifications } from '../redux/sidemenu/reducers';
import { RootState } from '../redux/store';
import PFEventStrategyFactory from '../utility/MixpanelUtils/PFEventStrategyFactory';
import { hasActiveFilters } from '../utility/notification.utility';

const shouldShowFilters = (notificationsLength: number, filtersApplied: boolean) =>
  notificationsLength > 0 || filtersApplied;

const Notifiche = () => {
  const dispatch = useAppDispatch();
  const { t } = useTranslation(['notifiche', 'common']);
  const { mandateId } = useParams();
  const [pageReady, setPageReady] = useState(false);
  const domicileBannerTypeRef = useRef('');
  const isLoadingStarted = useRef(false);
  const isFirstLoading = useRef(true);
  const filterNotificationsRef = useRef<{
    filtersApplied: boolean;
    cleanFilters: () => void;
  }>({
    filtersApplied: false,
    cleanFilters: () => void 0,
  });
  const { notifications, filters, sort, pagination, isFirstSearch } = useAppSelector(
    (state: RootState) => state.dashboardState
  );
  const { delegators } = useAppSelector((state: RootState) => state.generalInfoState);
  const loading = useAppSelector((state: RootState) => state.appState.loading.result);
  const { publishEvent } = useEventEmitter<A11yMessage>('a11y-message');

  const currentDelegator = delegators.find(
    (delegation: Delegator) => delegation.mandateId === mandateId
  );

  const isMobile = useIsMobile();

  const filtersApplied = filterNotificationsRef.current.filtersApplied;
  const showFilters = shouldShowFilters(notifications.length, filtersApplied);

  const getPageTitle = () => {
    if (currentDelegator) {
      return t('menu.notifiche-delegato', {
        ns: 'common',
        delegator: currentDelegator.delegator ? currentDelegator.delegator.displayName : '',
      });
    }
    if (delegators.length > 0) {
      return t('menu.notifiche-utente', { ns: 'common' });
    }

    return t('menu.notifiche', { ns: 'common' });
  };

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

  // API call, this function is passed to the ApiErrorWrapper component
  const fetchNotifications = useCallback(() => {
    const params = {
      ...filters,
      size: pagination.size,
      nextPagesKey:
        pagination.page === 0 ? undefined : pagination.nextPagesKey[pagination.page - 1],
    };
    void dispatch(
      getReceivedNotifications({
        ...params,
      })
    )
      .unwrap()
      .then((data) => {
        setPageReady(true);
        if (pagination.page === 0 && !mandateId && !hasActiveFilters(filters)) {
          dispatch(setHasNewNotifications(data.resultsPage.some((n) => n.isNewNotification)));
        }

        PFEventStrategyFactory.triggerEvent(
          mandateId
            ? PFEventsType.SEND_NOTIFICATION_DELEGATED
            : PFEventsType.SEND_YOUR_NOTIFICATIONS,
          {
            notifications: data.resultsPage,
            delegators,
            pagination,
            domicileBannerType: domicileBannerTypeRef.current,
          }
        );
      })
      .catch(() => setPageReady(true));
  }, [filters, pagination.size, pagination.page, mandateId]);

  // Pagination handlers
  const handleChangePage = (paginationData: PaginationData) => {
    dispatch(setPagination({ size: paginationData.size, page: paginationData.page }));
  };

  // Sort handlers
  const handleChangeSorting = (s: Sort<NotificationColumnData<RecipientNotification>>) => {
    dispatch(setSorting(s));
  };

  useEffect(() => {
    if (filters.mandateId !== mandateId) {
      dispatch(setMandateId(mandateId));
      return;
    }
    if (isFirstSearch) {
      dispatch(setFirstSearch(false));
      if (!mandateId) {
        // the notifications were loaded before opening the page: the next loading is a new search
        // eslint-disable-next-line functional/immutable-data
        isFirstLoading.current = false;
        setPageReady(true);
        PFEventStrategyFactory.triggerEvent(PFEventsType.SEND_YOUR_NOTIFICATIONS, {
          notifications,
          delegators,
          pagination,
          domicileBannerType: domicileBannerTypeRef.current,
        });
        return;
      }
    }
    fetchNotifications();
  }, [fetchNotifications, mandateId]);

  // Announce every time loading goes from true -> false, except for the first loading: when the
  // page is opened screen readers already announce its title and the two messages would overlap
  useEffect(() => {
    if (loading) {
      // eslint-disable-next-line functional/immutable-data
      isLoadingStarted.current = true;
      return;
    }
    // loading is false also when the page is rendered for the first time, before the API call
    if (!isLoadingStarted.current) {
      return;
    }
    if (isFirstLoading.current) {
      // eslint-disable-next-line functional/immutable-data
      isFirstLoading.current = false;
      return;
    }

    const msg =
      notifications.length > 0
        ? t('filters.loading_completed_with_results')
        : t('filters.loading_completed_no_results');

    const timeoutId = setTimeout(() => {
      publishEvent({ message: msg });
    }, 800);

    return () => {
      clearTimeout(timeoutId);
    };
  }, [loading, notifications.length]);

  return (
    <LoadingPageWrapper isInitialized={pageReady}>
      <Box p={3}>
        <TitleBox variantTitle="h4" title={getPageTitle()} mbTitle={isMobile ? 3 : 0} />
        {!mandateId && <DomicileBanner source={ContactSource.HOME_NOTIFICHE} my={3} />}
        <FilterNotifications
          ref={filterNotificationsRef}
          showFilters={showFilters}
          currentDelegator={currentDelegator}
        />
        <ApiErrorWrapper
          apiId={DASHBOARD_ACTIONS.GET_RECEIVED_NOTIFICATIONS}
          reloadAction={fetchNotifications}
        >
          {isMobile ? (
            <MobileNotifications
              notifications={notifications}
              sort={sort}
              onChangeSorting={handleChangeSorting}
              currentDelegator={currentDelegator}
              filtersApplied={filtersApplied}
              onCleanFilters={filterNotificationsRef.current.cleanFilters}
            />
          ) : (
            <DesktopNotifications
              notifications={notifications}
              sort={sort}
              onChangeSorting={handleChangeSorting}
              currentDelegator={currentDelegator}
              filtersApplied={filtersApplied}
              onCleanFilters={filterNotificationsRef.current.cleanFilters}
            />
          )}
          {notifications.length > 0 && (
            <CustomPagination
              paginationData={{
                size: pagination.size,
                page: pagination.page,
                totalElements,
              }}
              onPageRequest={handleChangePage}
              pagesToShow={pagesToShow}
              sx={
                isMobile
                  ? {
                      padding: '0',
                      '& .items-per-page-selector button': {
                        paddingLeft: 0,
                        height: '24px',
                      },
                    }
                  : { padding: '0' }
              }
            />
          )}
        </ApiErrorWrapper>
      </Box>
    </LoadingPageWrapper>
  );
};

export default Notifiche;
