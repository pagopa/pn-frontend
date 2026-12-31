import { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useParams } from 'react-router-dom';

import { Box, Typography } from '@mui/material';
import {
  ApiError,
  ApiErrorWrapper,
  EmptyErrorState,
  TitleBox,
  useErrors,
} from '@pagopa-pn/pn-commons';
import { MIBreadcrumbItem, MIBreadcrumbs } from '@pagopa/mui-italia';

import PnCampaignCommunications from '../components/Campaigns/PnCampaignCommunications';
import PnCampaignCommunicationsLoading from '../components/Campaigns/PnCampaignCommunicationsLoading';
import PnCampaignDetailCard from '../components/Campaigns/PnCampaignDetailCard';
import PnCampaignDetailLoading from '../components/Campaigns/PnCampaignDetailLoading';
import PnCampaignStatistics from '../components/Campaigns/PnCampaignStatistics';
import PnCampaignStatisticsLoading from '../components/Campaigns/PnCampaignStatisticsLoading';
import { CommunicationFilters } from '../models/Campaign';
import { PAEventsType } from '../models/PAEventsType';
import * as routes from '../navigation/routes.const';
import {
  CAMPAIGN_ACTIONS,
  getCampaignCommunications,
  getCampaignDetail,
  getCampaignStatistics,
} from '../redux/campaign/actions';
import {
  initialCommunicationFilters,
  initialCommunicationsPagination,
  resetCampaignCommunications,
  resetCampaignDetail,
} from '../redux/campaign/reducers';
import { useAppDispatch, useAppSelector, useSafeAppDispatch } from '../redux/hooks';
import { RootState } from '../redux/store';
import PAEventStrategyFactory from '../utility/MixpanelUtils/PAEventStrategyFactory';

const CampaignDetail: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const dispatch = useAppDispatch();
  const safeDispatch = useSafeAppDispatch();
  const campaign = useAppSelector((state: RootState) => state.campaignState.campaignDetail);
  const { data: campaignStatistics, isLoading: isCampaignStatisticsLoading } = useAppSelector(
    (state: RootState) => state.campaignState.campaignStatistics
  );
  const communicationFilters = useAppSelector(
    (state: RootState) => state.campaignState.communicationFilters
  );
  const communicationsPagination = useAppSelector(
    (state: RootState) => state.campaignState.communicationsPagination
  );
  const communicationsCampaignId = useAppSelector(
    (state: RootState) => state.campaignState.communicationsCampaignId
  );
  const { hasApiErrors } = useErrors();
  const [detailReady, setDetailReady] = useState(false);
  const [communicationsReady, setCommunicationsReady] = useState(false);
  const [showCommunications, setShowCommunications] = useState<boolean | null>(null);
  const { t } = useTranslation(['campaigns', 'common']);
  const hasCampaignDetailApiError = hasApiErrors(CAMPAIGN_ACTIONS.GET_CAMPAIGN_DETAIL);
  const hasCampaignCommunicationsApiError = hasApiErrors(
    CAMPAIGN_ACTIONS.GET_CAMPAIGN_COMMUNICATIONS
  );

  const fetchCampaignDetail = useCallback(() => {
    if (id) {
      setDetailReady(false);

      void dispatch(getCampaignDetail(id))
        .unwrap()
        .then(() => {
          PAEventStrategyFactory.triggerEvent(PAEventsType.SEND_PA_CAMPAIGN_DETAIL);
        })
        .catch(() => {})
        .finally(() => setDetailReady(true));
    }
  }, [dispatch, id]);

  const fetchCampaignStatistics = useCallback(() => {
    if (id) {
      void safeDispatch(getCampaignStatistics, id);
    }
  }, [safeDispatch, id]);

  const fetchCampaignCommunications = useCallback(
    (page: number, size: number, filters: CommunicationFilters, nextPagesKey?: string) => {
      if (id) {
        setCommunicationsReady(false);
        const outcomeFilters =
          {
            viewed: { viewed: true },
            delivered: { viewed: false, delivered: true },
          }[filters.outcome] ?? {};
        const filterParams = {
          recipientId: filters.recipientId || undefined,
          iunMatch: filters.iunMatch || undefined,
          status: filters.status.length > 0 ? filters.status : undefined,
          ...outcomeFilters,
        };
        const hasFiltersApplied = Object.values(filterParams).some((value) => value !== undefined);

        void dispatch(
          getCampaignCommunications({
            campaignId: id,
            ...filterParams,
            page,
            size,
            nextPagesKey,
          })
        )
          .unwrap()
          .then((response) => {
            setShowCommunications(
              (currentValue) =>
                hasFiltersApplied || (currentValue ?? (response.resultsPage?.length ?? 0) > 0)
            );
          })
          .catch(() => {})
          .finally(() => setCommunicationsReady(true));
      }
    },
    [dispatch, id]
  );

  const retryCampaignCommunications = () => {
    fetchCampaignCommunications(0, communicationsPagination.size, communicationFilters);
  };

  useEffect(() => {
    fetchCampaignDetail();
    return () => void dispatch(resetCampaignDetail());
  }, [dispatch, fetchCampaignDetail]);

  useEffect(() => {
    fetchCampaignStatistics();
  }, [fetchCampaignStatistics]);

  useEffect(() => {
    if (!id) {
      return;
    }

    if (communicationsCampaignId === id) {
      const { page, size, nextPagesKey } = communicationsPagination;
      fetchCampaignCommunications(
        page,
        size,
        communicationFilters,
        page === 0 ? undefined : nextPagesKey[page - 1]
      );
      return;
    }

    dispatch(resetCampaignCommunications(id));
    fetchCampaignCommunications(
      0,
      initialCommunicationsPagination.size,
      initialCommunicationFilters
    );
  }, []);

  const breadcrumb = (
    <MIBreadcrumbs
      backButtonLabel={t('detail.breadcrumb-back')}
      backButtonAction={() => navigate(routes.CAMPAIGNS)}
    >
      <MIBreadcrumbItem
        label={t('detail.breadcrumb-root')}
        onClick={() => navigate(routes.CAMPAIGNS)}
        data-testid="breadcrumb-root-button"
      />
      <MIBreadcrumbItem
        label={campaign.title || t('detail.empty-state.campaign-title-placeholder')}
        current
      />
    </MIBreadcrumbs>
  );

  return (
    <Box
      sx={{
        p: 3,
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: 'grey.50',
      }}
    >
      {breadcrumb}
      {!detailReady && <PnCampaignDetailLoading />}
      {detailReady && hasCampaignDetailApiError && (
        <ApiError
          apiId={CAMPAIGN_ACTIONS.GET_CAMPAIGN_DETAIL}
          customErrorComponent={
            <EmptyErrorState
              variant="error"
              title={t('detail.empty-state.generic-error')}
              action={{
                label: t('detail.empty-state.generic-error-cta'),
                onClick: fetchCampaignDetail,
              }}
            />
          }
        />
      )}

      {detailReady && !hasCampaignDetailApiError && (
        <>
          <TitleBox
            title={campaign.title}
            subTitle={campaign.description}
            mbTitle={1}
            mbSubTitle={2}
            variantSubTitle="body1"
          />
          <PnCampaignDetailCard
            creationDate={campaign.startDate}
            campaignId={campaign.campaignId}
            serviceName={campaign.serviceName}
            channels={campaign.channels
              .map((channel) => t(`detail.channels.${channel}`))
              .join(' · ')}
          />
        </>
      )}

      <Typography component="h2" variant="h6" sx={{ mt: 3, mb: 1 }}>
        {t('detail.statistics.title')}
      </Typography>

      {isCampaignStatisticsLoading ? (
        <PnCampaignStatisticsLoading />
      ) : (
        <ApiErrorWrapper
          apiId={CAMPAIGN_ACTIONS.GET_CAMPAIGN_STATISTICS}
          customErrorComponent={
            <EmptyErrorState
              variant="error"
              title={t('detail.empty-state.generic-error-statistics')}
              action={{
                label: t('detail.empty-state.generic-error-cta'),
                onClick: fetchCampaignStatistics,
              }}
            />
          }
        >
          {campaignStatistics && <PnCampaignStatistics statistics={campaignStatistics} />}
        </ApiErrorWrapper>
      )}

      <Typography component="h2" variant="h6" sx={{ mt: 3 }}>
        {t('detail.communications.title')}
      </Typography>

      {!communicationsReady && <PnCampaignCommunicationsLoading />}
      {communicationsReady && hasCampaignCommunicationsApiError && (
        <ApiError
          apiId={CAMPAIGN_ACTIONS.GET_CAMPAIGN_COMMUNICATIONS}
          customErrorComponent={
            <EmptyErrorState
              variant="error"
              title={t('detail.empty-state.generic-error-comunications')}
              action={{
                label: t('detail.empty-state.generic-error-cta'),
                onClick: retryCampaignCommunications,
              }}
            />
          }
        />
      )}

      {communicationsReady && !hasCampaignCommunicationsApiError && (
        <>
          {showCommunications ? (
            <PnCampaignCommunications
              campaignId={id ?? ''}
              fetchCampaignCommunications={fetchCampaignCommunications}
            />
          ) : (
            <EmptyErrorState
              variant="empty"
              title={t('detail.communications.empty-state.title')}
              description={t('detail.communications.empty-state.description')}
            />
          )}
        </>
      )}
    </Box>
  );
};

export default CampaignDetail;
