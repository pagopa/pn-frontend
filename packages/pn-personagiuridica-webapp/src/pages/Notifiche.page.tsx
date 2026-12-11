import { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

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
  useHasPermissions,
  useIsMobile,
} from '@pagopa-pn/pn-commons';

import DomicileBanner from '../components/DomicileBanner/DomicileBanner';
import LoadingPageWrapper from '../components/LoadingPageWrapper/LoadingPageWrapper';
import DesktopNotifications from '../components/Notifications/DesktopNotifications';
import FilterNotifications from '../components/Notifications/FilterNotifications';
import GroupSelector from '../components/Notifications/GroupSelector';
import MobileNotifications from '../components/Notifications/MobileNotifications';
import { PGEventsType } from '../models/PGEventsType';
import { PNRole } from '../models/User';
import { ContactSource } from '../models/contacts';
import { contactsSelectors } from '../redux/contact/reducers';
import { DASHBOARD_ACTIONS, getReceivedNotifications } from '../redux/dashboard/actions';
import {
  setIsDelegatedPage,
  setNotificationFilters,
  setPagination,
  setSorting,
} from '../redux/dashboard/reducers';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { setHasNewNotifications } from '../redux/sidemenu/reducers';
import { RootState } from '../redux/store';
import PGEventStrategyFactory from '../utility/MixpanelUtils/PGEventStrategyFactory';
import { hasActiveFilters } from '../utility/notification.utility';

type Props = {
  isDelegatedPage?: boolean;
};

const shouldShowFilters = (notificationsLength: number, filtersApplied: boolean) =>
  notificationsLength > 0 || filtersApplied;

const Notifiche = ({ isDelegatedPage = false }: Props) => {
  const dispatch = useAppDispatch();
  const { t } = useTranslation(['notifiche']);
  const [pageReady, setPageReady] = useState(false);
  const domicileBannerTypeRef = useRef('');
  const filterNotificationsRef = useRef<{
    filtersApplied: boolean;
    cleanFilters: () => void;
  }>({
    filtersApplied: false,
    cleanFilters: () => void 0,
  });

  const {
    notifications,
    filters,
    sort,
    pagination,
    isDelegatedPage: storedIsDelegatedPage,
  } = useAppSelector((state: RootState) => state.dashboardState);
  const { defaultEMAILAddress, defaultSMSAddress, addresses } = useAppSelector(
    contactsSelectors.selectAddresses
  );
  const { delegates, delegators } = useAppSelector(
    (state: RootState) => state.delegationsState.delegations
  );
  const loading = useAppSelector((state: RootState) => state.appState.loading.result);
  const { publishEvent } = useEventEmitter<A11yMessage>('a11y-message');
  const organization = useAppSelector((state: RootState) => state.userState.user.organization);
  const role = organization?.roles ? organization?.roles[0] : null;

  const userHasAdminPermissions = useHasPermissions(role ? [role.role] : [], [PNRole.ADMIN]);

  const organizationGroup = organization.groups ? organization.groups[0] : undefined;
  const delegationGroup = filters.group ? filters.group : organizationGroup;
  const group = isDelegatedPage ? delegationGroup : undefined;

  const isMobile = useIsMobile();

  const filtersApplied = filterNotificationsRef.current.filtersApplied;
  const showFilters = shouldShowFilters(notifications.length, filtersApplied);

  const pageTitle = !isDelegatedPage
    ? t('title', { organization: organization.name })
    : t('title-delegated-notifications');

  const hasGroupSelector =
    isDelegatedPage && organization.groups && organization.groups?.length > 0;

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

  const registerNotificationSectionSuperProperties = useCallback(
    (notificationsCount: number) => {
      if (userHasAdminPermissions && !organizationGroup) {
        PGEventStrategyFactory.triggerEvent(PGEventsType.SEND_PG_HAS_EMAIL, {
          value: !!defaultEMAILAddress,
        });

        PGEventStrategyFactory.triggerEvent(PGEventsType.SEND_PG_HAS_SMS, {
          value: !!defaultSMSAddress,
        });

        PGEventStrategyFactory.triggerEvent(PGEventsType.SEND_PG_HAS_DIGITAL_DOMICILE, {
          addresses,
        });
      }

      PGEventStrategyFactory.triggerEvent(PGEventsType.SEND_PG_HAS_MANDATE, {
        value: delegators.length > 0,
      });

      PGEventStrategyFactory.triggerEvent(PGEventsType.SEND_PG_HAS_MANDATE_GIVEN, {
        value: delegates.length > 0,
      });

      PGEventStrategyFactory.triggerEvent(PGEventsType.SEND_PG_HAS_NOTIFICATIONS, {
        value: notificationsCount > 0,
      });
    },
    [
      userHasAdminPermissions,
      organizationGroup,
      defaultEMAILAddress,
      defaultSMSAddress,
      addresses,
      delegators.length,
      delegates.length,
    ]
  );

  // API call, this function is passed to the ApiErrorWrapper component
  const fetchNotifications = useCallback(() => {
    const params = {
      ...filters,
      size: pagination.size,
      nextPagesKey:
        pagination.page === 0 ? undefined : pagination.nextPagesKey[pagination.page - 1],
      group,
      isDelegatedPage,
    };

    dispatch(getReceivedNotifications(params))
      .unwrap()
      .then((data) => {
        setPageReady(true);

        if (pagination.page === 0 && !isDelegatedPage && !hasActiveFilters(filters)) {
          dispatch(
            setHasNewNotifications(
              data.resultsPage.some((notifications) => notifications.isNewNotification)
            )
          );
        }

        if (!isDelegatedPage) {
          registerNotificationSectionSuperProperties(data.resultsPage.length);
          PGEventStrategyFactory.triggerEvent(PGEventsType.SEND_PG_YOUR_NOTIFICATION, {
            notifications: data.resultsPage,
            pageNumber: pagination.page,
            domicileBannerType: domicileBannerTypeRef.current,
          });

          return;
        }

        PGEventStrategyFactory.triggerEvent(PGEventsType.SEND_PG_NOTIFICATION_DELEGATED, {
          notifications: data.resultsPage,
          pageNumber: pagination.page,
        });
      })
      .catch(() => setPageReady(true));
  }, [
    filters,
    pagination.size,
    pagination.page,
    group,
    isDelegatedPage,
    registerNotificationSectionSuperProperties,
  ]);

  // Pagination handlers
  const handleChangePage = (paginationData: PaginationData) => {
    dispatch(setPagination({ size: paginationData.size, page: paginationData.page }));
  };

  // Sort handlers
  const handleChangeSorting = (s: Sort<NotificationColumnData<RecipientNotification>>) => {
    dispatch(setSorting(s));
  };

  const handleGroupSelction = (id: string) => {
    dispatch(setNotificationFilters({ ...filters, group: id }));
  };

  const handleDomicileBannerResolved = useCallback((domicileBannerType: string) => {
    // eslint-disable-next-line functional/immutable-data
    domicileBannerTypeRef.current = domicileBannerType;
  }, []);

  useEffect(() => {
    if (storedIsDelegatedPage !== isDelegatedPage) {
      dispatch(setIsDelegatedPage(isDelegatedPage));
      return;
    }
    if (isDelegatedPage && filters.communicationType) {
      dispatch(setNotificationFilters({ ...filters, communicationType: '' }));
      return;
    }

    fetchNotifications();
  }, [fetchNotifications, isDelegatedPage, filters, dispatch, storedIsDelegatedPage]);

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

    return () => {
      clearTimeout(timeoutId);
    };
  }, [loading, notifications.length]);

  return (
    <LoadingPageWrapper isInitialized={pageReady}>
      <Box p={3}>
        <TitleBox
          variantTitle="h4"
          title={pageTitle}
          mbTitle={isMobile ? 3 : 0}
          propsTitle={
            hasGroupSelector
              ? {
                  display: 'flex',
                  justifyContent: 'space-between',
                }
              : undefined
          }
          titleButton={
            hasGroupSelector && (
              <GroupSelector currentGroup={group ?? ''} onGroupSelection={handleGroupSelction} />
            )
          }
        />
        {userHasAdminPermissions && !organizationGroup && !isDelegatedPage && (
          <DomicileBanner
            source={ContactSource.HOME_NOTIFICHE}
            onBannerResolved={handleDomicileBannerResolved}
            my={3}
          />
        )}
        <FilterNotifications
          ref={filterNotificationsRef}
          showFilters={showFilters}
          isDelegatedPage={isDelegatedPage}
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
              isDelegatedPage={isDelegatedPage}
              filtersApplied={filtersApplied}
              onCleanFilters={filterNotificationsRef.current.cleanFilters}
            />
          ) : (
            <DesktopNotifications
              notifications={notifications}
              sort={sort}
              onChangeSorting={handleChangeSorting}
              isDelegatedPage={isDelegatedPage}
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
