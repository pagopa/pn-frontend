import MockAdapter from 'axios-mock-adapter';

import { campaignsDTO, campaignsPage2DTO } from '../../../__mocks__/Campaigns.mock';
import { apiClient } from '../../../api/apiClients';
import {
  BffCampaignDetailResponseV1,
  BffCampaignSearchResponseV1,
  BffInformalSenderNotificationSearchResponse,
  CampaignStatus,
  ChannelType,
  InformalNotificationStatusV1,
} from '../../../generated-client/informal-notifications';
import { store } from '../../store';
import { getCampaignCommunications, getCampaignDetail, getCampaigns } from '../actions';
import campaignSlice, {
  resetCampaignCommunications,
  resetCampaignDetail,
  resetCommunicationsPagination,
} from '../reducers';

const campaign: BffCampaignDetailResponseV1 = {
  campaignId: 'FattOrd',
  title: 'Fatturazione Ordinaria',
  description: 'Test campaign',
  startDate: '2026-07-10T10:00:00Z',
  campaignStatus: CampaignStatus.InProgress,
  serviceName: 'Servizi idrici',
  channels: [ChannelType.Io, ChannelType.Email, ChannelType.Pec],
};

const campaignCommunications: BffInformalSenderNotificationSearchResponse = {
  resultsPage: [],
  moreResult: false,
  nextPagesKey: [],
};

describe('Campaign redux state tests', () => {
  let mock: MockAdapter;

  const campaignsPath = (size?: number) =>
    `/bff/v1/notifications/informal/campaigns?size=${size ?? 10}`;

  beforeAll(() => {
    mock = new MockAdapter(apiClient);
  });

  afterEach(() => {
    mock.reset();
  });

  afterAll(() => {
    mock.restore();
  });

  it('Initial state', () => {
    const state = store.getState().campaignState;

    expect(state).toEqual({
      campaigns: [],
      campaignDetail: {},
      communicationsCampaignId: '',
      campaignCommunications: {},
      pagination: {
        nextPagesKey: [],
        size: 10,
        page: 0,
        moreResult: false,
      },
      communicationsPagination: {
        nextPagesKey: [],
        size: 10,
        page: 0,
        moreResult: false,
      },
      communicationFilters: {
        recipientId: '',
        iunMatch: '',
        status: [],
        outcome: '',
      },
    });
  });

  it('Should be able to fetch the campaigns list', async () => {
    mock.onGet(campaignsPath()).reply(200, campaignsDTO);

    const action = await store.dispatch(getCampaigns({ page: 0, size: 10 }));

    const payload = action.payload as BffCampaignSearchResponseV1;

    expect(action.type).toBe('getCampaigns/fulfilled');
    expect(payload).toEqual(campaignsDTO);
    expect(store.getState().campaignState.campaigns).toStrictEqual(campaignsDTO.resultsPage);
    expect(store.getState().campaignState.pagination.moreResult).toBe(true);
    expect(store.getState().campaignState.pagination.nextPagesKey).toEqual(['page-key-1']);
  });

  it('Should not duplicate nextPagesKey', async () => {
    mock.onGet(campaignsPath()).reply(200, campaignsDTO);

    await store.dispatch(getCampaigns({ page: 0, size: 10 }));
    await store.dispatch(getCampaigns({ page: 0, size: 10 }));

    expect(store.getState().campaignState.pagination.nextPagesKey).toEqual(['page-key-1']);
  });

  it('Should update pagination when campaigns are retrieved', async () => {
    mock.onGet(campaignsPath()).reply(200, campaignsDTO);

    await store.dispatch(getCampaigns({ page: 1, size: 10 }));

    expect(store.getState().campaignState.pagination).toEqual({
      page: 1,
      size: 10,
      moreResult: true,
      nextPagesKey: ['page-key-1'],
    });
  });

  it('Should reset pagination when page size changes', async () => {
    mock.onGet(campaignsPath()).replyOnce(200, campaignsDTO);
    mock.onGet(campaignsPath(20)).replyOnce(200, campaignsPage2DTO);

    await store.dispatch(getCampaigns({ page: 0, size: 10 }));

    expect(store.getState().campaignState.pagination.nextPagesKey).toEqual(['page-key-1']);

    await store.dispatch(getCampaigns({ page: 0, size: 20 }));

    expect(store.getState().campaignState.pagination).toEqual({
      nextPagesKey: [],
      size: 20,
      page: 0,
      moreResult: false,
    });
  });

  it('Should set campaign detail when getCampaignDetail is fulfilled', () => {
    const action = getCampaignDetail.fulfilled(campaign, '', campaign.campaignId);

    const state = campaignSlice.reducer(undefined, action);

    expect(state.campaignDetail).toEqual(campaign);
  });

  it('Should be able to fetch campaign detail', async () => {
    mock
      .onGet(`/bff/v1/notifications/informal/campaigns/${campaign.campaignId}`)
      .reply(200, campaign);

    const action = await store.dispatch(getCampaignDetail(campaign.campaignId));

    expect(action.type).toBe('getCampaignDetail/fulfilled');
    expect(action.payload).toEqual(campaign);

    expect(store.getState().campaignState.campaignDetail).toStrictEqual(campaign);
  });

  it('Should reset campaign detail', () => {
    const stateWithCampaign = {
      campaigns: [],
      campaignDetail: campaign,
      communicationsCampaignId: '',
      campaignCommunications: {},
      communicationFilters: {
        recipientId: '',
        iunMatch: '',
        status: [] as Array<InformalNotificationStatusV1>,
        outcome: '',
      },
      pagination: {
        nextPagesKey: [] as Array<string>,
        size: 10,
        page: 0,
        moreResult: false,
      },
      communicationsPagination: {
        nextPagesKey: [],
        size: 10,
        page: 0,
        moreResult: false,
      },
    };

    const state = campaignSlice.reducer(stateWithCampaign, resetCampaignDetail());

    expect(state).toEqual({
      campaigns: [],
      campaignDetail: {},
      communicationsCampaignId: '',
      campaignCommunications: {},
      communicationFilters: {
        recipientId: '',
        iunMatch: '',
        status: [],
        outcome: '',
      },
      pagination: {
        nextPagesKey: [],
        size: 10,
        page: 0,
        moreResult: false,
      },
      communicationsPagination: {
        nextPagesKey: [],
        size: 10,
        page: 0,
        moreResult: false,
      },
    });
  });

  it('Should reset campaign communications, filters and pagination', () => {
    const stateWithCommunications = campaignSlice.reducer(
      undefined,
      getCampaignCommunications.fulfilled(
        { resultsPage: [], moreResult: true, nextPagesKey: ['key-1'] },
        '',
        {
          campaignId: campaign.campaignId,
          page: 1,
          size: 20,
          iunMatch: 'ABCD-EFGH-IJKL-123456-M-1',
          status: [InformalNotificationStatusV1.Processing],
          viewed: true,
        }
      )
    );

    const state = campaignSlice.reducer(
      stateWithCommunications,
      resetCampaignCommunications('another-campaign')
    );

    expect(state.communicationsCampaignId).toBe('another-campaign');
    expect(state.campaignCommunications).toEqual({});
    expect(state.communicationFilters).toEqual({
      recipientId: '',
      iunMatch: '',
      status: [],
      outcome: '',
    });
    expect(state.communicationsPagination).toEqual({
      nextPagesKey: [],
      size: 10,
      page: 0,
      moreResult: false,
    });
  });

  it.each([
    {
      outcome: 'delivered',
      filters: { viewed: false, delivered: true, paid: false },
    },
    {
      outcome: 'viewed',
      filters: { viewed: true, paid: false },
    },
    {
      outcome: 'paid',
      filters: { paid: true },
    },
  ])(
    'Should reset communications pagination preserving $outcome filter and page size',
    ({ outcome, filters }) => {
      const stateWithCommunications = campaignSlice.reducer(
        undefined,
        getCampaignCommunications.fulfilled(
          { resultsPage: [], moreResult: true, nextPagesKey: ['key-1'] },
          '',
          {
            campaignId: campaign.campaignId,
            page: 1,
            size: 20,
            iunMatch: 'ABCD-EFGH-IJKL-123456-M-1',
            status: [InformalNotificationStatusV1.Processing],
            ...filters,
          }
        )
      );

      const state = campaignSlice.reducer(stateWithCommunications, resetCommunicationsPagination());

      expect(state.communicationFilters).toEqual({
        recipientId: '',
        iunMatch: 'ABCD-EFGH-IJKL-123456-M-1',
        status: [InformalNotificationStatusV1.Processing],
        outcome,
      });

      expect(state.communicationsPagination).toEqual({
        nextPagesKey: [],
        size: 20,
        page: 0,
        moreResult: false,
      });
    }
  );

  it('Should set campaign communications when getCampaignCommunications is fulfilled', () => {
    const action = getCampaignCommunications.fulfilled(campaignCommunications, '', {
      campaignId: campaign.campaignId,
      page: 0,
      size: 10,
    });

    const state = campaignSlice.reducer(undefined, action);

    expect(state.campaignCommunications).toEqual(campaignCommunications);
  });
});
