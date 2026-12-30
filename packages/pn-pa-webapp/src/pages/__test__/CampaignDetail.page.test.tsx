import MockAdapter from 'axios-mock-adapter';

import {
  AppResponseMessage,
  ResponseEventDispatcher,
  formatToTimezoneString,
  tenYearsAgo,
  today,
} from '@pagopa-pn/pn-commons';

import { campaignDetailMock, comunicationsList } from '../../__mocks__/CampaignDetail.mock';
import { notificationsDTO } from '../../__mocks__/Notifications.mock';
import { RenderResult, act, fireEvent, render, waitFor, within } from '../../__test__/test-utils';
import { apiClient } from '../../api/apiClients';
import CampaignDetail from '../CampaignDetail.page';

describe('CampaignDetail Page', () => {
  let result: RenderResult;
  let mock: MockAdapter;

  const startParam = encodeURIComponent(formatToTimezoneString(tenYearsAgo));
  const endParam = encodeURIComponent(formatToTimezoneString(today));

  const informalIun = comunicationsList.resultsPage![0].iun!;
  const legalIun = notificationsDTO.resultsPage[0].iun;

  const comunicationsListPath = `/bff/v1/informal/campaigns/${campaignDetailMock.campaignId}/notifications/sent?startDate=${startParam}&endDate=${endParam}&size=10`;

  beforeAll(() => {
    mock = new MockAdapter(apiClient);
  });

  afterEach(() => {
    mock.reset();
  });

  afterAll(() => {
    mock.restore();
  });

  it('renders campaign detail', async () => {
    mock
      .onGet(`/bff/v1/notifications/informal/campaigns/${campaignDetailMock.campaignId}`)
      .reply(200, campaignDetailMock);

    mock.onGet(comunicationsListPath).reply(200, comunicationsList);

    await act(async () => {
      result = render(<CampaignDetail />, {
        route: `/campaigns/${campaignDetailMock.campaignId}`,
        path: '/campaigns/:id',
      });
    });

    await waitFor(() => {
      expect(
        result.getByRole('heading', {
          name: campaignDetailMock.title,
        })
      ).toBeInTheDocument();
    });

    expect(result.getByText(campaignDetailMock.description)).toBeInTheDocument();
    expect(result.getByText(campaignDetailMock.campaignId)).toBeInTheDocument();
    expect(result.getByText(campaignDetailMock.serviceName)).toBeInTheDocument();
    const campaignsList = result.getByTestId('campaignsList');
    expect(campaignsList).toBeInTheDocument();

    expect(mock.history.get).toHaveLength(2);
    expect(mock.history.get[0].url).toBe(
      `/bff/v1/notifications/informal/campaigns/${campaignDetailMock.campaignId}`
    );
    expect(mock.history.get[1].url).toBe(comunicationsListPath);
  });

  it('shows campaign detail while communications are still loading, without global loading', async () => {
    let resolveCommunications: (value: [number, typeof comunicationsList]) => void = () => {};

    mock
      .onGet(`/bff/v1/notifications/informal/campaigns/${campaignDetailMock.campaignId}`)
      .reply(200, campaignDetailMock);

    mock.onGet(comunicationsListPath).reply(
      () =>
        new Promise((resolve) => {
          resolveCommunications = resolve;
        })
    );

    await act(async () => {
      result = render(<CampaignDetail />, {
        route: `/campaigns/${campaignDetailMock.campaignId}`,
        path: '/campaigns/:id',
      });
    });

    await waitFor(() => {
      expect(
        result.getByRole('heading', {
          name: campaignDetailMock.title,
        })
      ).toBeInTheDocument();
    });

    expect(result.getByTestId('campaignCommunicationsLoading')).toBeInTheDocument();
    expect(result.queryByTestId('campaignsList')).not.toBeInTheDocument();
    expect(result.testStore.getState().appState.loading.result).toBe(false);

    await act(async () => {
      resolveCommunications([200, comunicationsList]);
    });

    await waitFor(() => {
      expect(result.getByTestId('campaignsList')).toBeInTheDocument();
    });
    expect(result.queryByTestId('campaignCommunicationsLoading')).not.toBeInTheDocument();
  });

  it('renders api error when campaign detail request fails', async () => {
    mock
      .onGet(`/bff/v1/notifications/informal/campaigns/${campaignDetailMock.campaignId}`)
      .reply(500);

    mock.onGet(comunicationsListPath).reply(200, comunicationsList);

    await act(async () => {
      result = render(
        <>
          <ResponseEventDispatcher />
          <AppResponseMessage />
          <CampaignDetail />
        </>,
        {
          route: `/campaigns/${campaignDetailMock.campaignId}`,
          path: '/campaigns/:id',
        }
      );
    });

    const detailErrorState = await waitFor(() => result.getByTestId('emptyState'));

    expect(detailErrorState).toBeInTheDocument();

    expect(
      within(detailErrorState).getByRole('button', {
        name: 'detail.empty-state.generic-error-cta',
      })
    ).toBeInTheDocument();
  });

  it('retries campaign detail request', async () => {
    const campaignDetailUrl = `/bff/v1/notifications/informal/campaigns/${campaignDetailMock.campaignId}`;

    mock.onGet(campaignDetailUrl).reply(500);

    mock.onGet(comunicationsListPath).reply(200, comunicationsList);

    await act(async () => {
      result = render(
        <>
          <ResponseEventDispatcher />
          <AppResponseMessage />
          <CampaignDetail />
        </>,
        {
          route: `/campaigns/${campaignDetailMock.campaignId}`,
          path: '/campaigns/:id',
        }
      );
    });

    await waitFor(() => {
      const campaignDetailRequests = mock.history.get.filter(
        ({ url }) => url === campaignDetailUrl
      );

      expect(campaignDetailRequests).toHaveLength(1);
    });

    const detailErrorState = await waitFor(() => result.getByTestId('emptyState'));

    expect(detailErrorState).toBeInTheDocument();

    fireEvent.click(
      within(detailErrorState).getByRole('button', {
        name: 'detail.empty-state.generic-error-cta',
      })
    );

    await waitFor(() => {
      expect(mock.history.get).toHaveLength(3);
      expect(mock.history.get[2].url).toBe(
        `/bff/v1/notifications/informal/campaigns/${campaignDetailMock.campaignId}`
      );
    });
  });

  it('renders api error when comunications list request fails', async () => {
    mock
      .onGet(`/bff/v1/notifications/informal/campaigns/${campaignDetailMock.campaignId}`)
      .reply(200, campaignDetailMock);

    mock.onGet(comunicationsListPath).reply(500);

    await act(async () => {
      result = render(
        <>
          <ResponseEventDispatcher />
          <AppResponseMessage />
          <CampaignDetail />
        </>,
        {
          route: `/campaigns/${campaignDetailMock.campaignId}`,
          path: '/campaigns/:id',
        }
      );
    });

    const listErrorState = await waitFor(() => result.getByTestId('emptyState'));

    expect(listErrorState).toBeInTheDocument();

    expect(
      within(listErrorState).getByRole('button', {
        name: 'detail.empty-state.generic-error-cta',
      })
    ).toBeInTheDocument();
  });

  it('retries comunications list request', async () => {
    mock
      .onGet(`/bff/v1/notifications/informal/campaigns/${campaignDetailMock.campaignId}`)
      .reply(200, campaignDetailMock);

    mock.onGet(comunicationsListPath).reply(500);

    await act(async () => {
      result = render(
        <>
          <ResponseEventDispatcher />
          <AppResponseMessage />
          <CampaignDetail />
        </>,
        {
          route: `/campaigns/${campaignDetailMock.campaignId}`,
          path: '/campaigns/:id',
        }
      );
    });

    await waitFor(() => {
      const campaignDetailRequests = mock.history.get.filter(
        ({ url }) => url === comunicationsListPath
      );

      expect(campaignDetailRequests).toHaveLength(1);
    });

    const listErrorState = await waitFor(() => result.getByTestId('emptyState'));

    expect(listErrorState).toBeInTheDocument();

    fireEvent.click(
      within(listErrorState).getByRole('button', {
        name: 'detail.empty-state.generic-error-cta',
      })
    );

    await waitFor(() => {
      expect(mock.history.get).toHaveLength(3);
      expect(mock.history.get[2].url).toBe(comunicationsListPath);
    });
  });

  const filteredState = (campaignId: string) => ({
    campaignState: {
      campaigns: [],
      campaignDetail: {},
      communicationsCampaignId: campaignId,
      campaignCommunications: {},
      communicationFilters: {
        recipientId: '',
        iunMatch: informalIun,
        status: [],
        outcome: '',
      },
      pagination: { nextPagesKey: [], size: 10, page: 0, moreResult: false },
      communicationsPagination: { nextPagesKey: ['key-1'], size: 20, page: 1, moreResult: true },
    },
  });

  it('resets communications filters and pagination when opening another campaign', async () => {
    mock
      .onGet(`/bff/v1/notifications/informal/campaigns/${campaignDetailMock.campaignId}`)
      .reply(200, campaignDetailMock);
    mock.onGet(comunicationsListPath).reply(200, comunicationsList);

    await act(async () => {
      result = render(<CampaignDetail />, {
        route: `/campaigns/${campaignDetailMock.campaignId}`,
        path: '/campaigns/:id',
        preloadedState: filteredState('another-campaign'),
      });
    });

    await waitFor(() => {
      expect(mock.history.get).toHaveLength(2);
    });
    expect(mock.history.get[1].url).toBe(comunicationsListPath);
    expect(result.testStore.getState().campaignState.communicationsCampaignId).toBe(
      campaignDetailMock.campaignId
    );
  });

  it('keeps communications filters and pagination when coming back to the same campaign', async () => {
    const filteredComunicationsListPath = `/bff/v1/informal/campaigns/${campaignDetailMock.campaignId}/notifications/sent?startDate=${startParam}&endDate=${endParam}&iunMatch=${informalIun}&size=20&nextPagesKey=key-1`;

    mock
      .onGet(`/bff/v1/notifications/informal/campaigns/${campaignDetailMock.campaignId}`)
      .reply(200, campaignDetailMock);
    mock.onGet(filteredComunicationsListPath).reply(200, comunicationsList);

    await act(async () => {
      result = render(<CampaignDetail />, {
        route: `/campaigns/${campaignDetailMock.campaignId}`,
        path: '/campaigns/:id',
        preloadedState: filteredState(campaignDetailMock.campaignId),
      });
    });

    await waitFor(() => {
      expect(mock.history.get).toHaveLength(2);
    });
    expect(mock.history.get[1].url).toBe(filteredComunicationsListPath);
  });

  it('shows communications filters when applied filters return no results', async () => {
    const filteredComunicationsListPath = `/bff/v1/informal/campaigns/${campaignDetailMock.campaignId}/notifications/sent?startDate=${startParam}&endDate=${endParam}&iunMatch=${informalIun}&size=20&nextPagesKey=key-1`;

    mock
      .onGet(`/bff/v1/notifications/informal/campaigns/${campaignDetailMock.campaignId}`)
      .reply(200, campaignDetailMock);
    mock
      .onGet(filteredComunicationsListPath)
      .reply(200, { resultsPage: [], moreResult: false, nextPagesKey: [] });

    await act(async () => {
      result = render(<CampaignDetail />, {
        route: `/campaigns/${campaignDetailMock.campaignId}`,
        path: '/campaigns/:id',
        preloadedState: filteredState(campaignDetailMock.campaignId),
      });
    });

    await waitFor(() => {
      expect(result.getByTestId('campaignsList')).toBeInTheDocument();
    });
    expect(
      result.queryByText('detail.communications.no-communications-title')
    ).not.toBeInTheDocument();
  });

  it('resets communications pagination when applying filters', async () => {
    const paginatedState = {
      campaignState: {
        campaigns: [],
        campaignDetail: {},
        communicationsCampaignId: campaignDetailMock.campaignId,
        campaignCommunications: comunicationsList,
        communicationFilters: {
          recipientId: '',
          iunMatch: '',
          status: [],
          outcome: '',
        },
        pagination: { nextPagesKey: [], size: 10, page: 0, moreResult: false },
        communicationsPagination: {
          nextPagesKey: ['key-1'],
          size: 10,
          page: 0,
          moreResult: true,
        },
      },
    };

    const filteredComunicationsListPath = `/bff/v1/informal/campaigns/${campaignDetailMock.campaignId}/notifications/sent?startDate=${startParam}&endDate=${endParam}&iunMatch=${informalIun}&size=10`;

    mock
      .onGet(`/bff/v1/notifications/informal/campaigns/${campaignDetailMock.campaignId}`)
      .reply(200, campaignDetailMock);

    mock.onGet(comunicationsListPath).reply(200, comunicationsList);

    mock.onGet(filteredComunicationsListPath).reply(200, {
      resultsPage: comunicationsList.resultsPage?.slice(0, 2) ?? [],
      moreResult: false,
      nextPagesKey: [],
    });

    await act(async () => {
      result = render(<CampaignDetail />, {
        route: `/campaigns/${campaignDetailMock.campaignId}`,
        path: '/campaigns/:id',
        preloadedState: paginatedState,
      });
    });

    await waitFor(() => {
      expect(mock.history.get).toHaveLength(2);
    });

    fireEvent.change(result.getByLabelText('detail.communications.iun'), {
      target: { value: informalIun },
    });

    fireEvent.click(
      result.getByRole('button', {
        name: 'button.filtra',
      })
    );

    await waitFor(() => {
      expect(mock.history.get).toHaveLength(3);
    });

    expect(mock.history.get[2].url).toBe(filteredComunicationsListPath);

    expect(result.testStore.getState().campaignState.communicationsPagination).toEqual({
      nextPagesKey: [],
      size: 10,
      page: 0,
      moreResult: false,
    });

    expect(result.container.querySelector('#page2')).not.toBeInTheDocument();
  });

  it.each([
    {
      outcome: 'delivered',
      queryParams: 'viewed=false&delivered=true&paid=false',
    },
    {
      outcome: 'viewed',
      queryParams: 'viewed=true&paid=false',
    },
    {
      outcome: 'paid',
      queryParams: 'paid=true',
    },
  ])('filters $outcome communications', async ({ outcome, queryParams }) => {
    const filteredCommunicationsListPath =
      `/bff/v1/informal/campaigns/${campaignDetailMock.campaignId}/notifications/sent` +
      `?startDate=${startParam}&endDate=${endParam}&${queryParams}&size=10`;

    mock
      .onGet(`/bff/v1/notifications/informal/campaigns/${campaignDetailMock.campaignId}`)
      .reply(200, campaignDetailMock);

    mock.onGet(comunicationsListPath).reply(200, comunicationsList);

    mock.onGet(filteredCommunicationsListPath).reply(200, {
      resultsPage: [],
      moreResult: false,
      nextPagesKey: [],
    });

    await act(async () => {
      result = render(<CampaignDetail />, {
        route: `/campaigns/${campaignDetailMock.campaignId}`,
        path: '/campaigns/:id',
      });
    });

    await waitFor(() => {
      expect(result.getByTestId('campaignsList')).toBeInTheDocument();
    });

    fireEvent.mouseDown(
      result.getByTestId('communicationOutcome').querySelector('[role="combobox"]')!
    );

    const outcomeOption = await result.findByRole('option', {
      name: `detail.communications.outcomes.${outcome}`,
    });

    fireEvent.click(outcomeOption);

    fireEvent.click(
      result.getByRole('button', {
        name: 'button.filtra',
      })
    );

    await waitFor(() => {
      expect(mock.history.get).toHaveLength(3);
    });

    expect(mock.history.get[2].url).toBe(filteredCommunicationsListPath);
  });

  it('correctly updates the communication outcome filter across consecutive searches', async () => {
    const communicationsPath =
      `/bff/v1/informal/campaigns/${campaignDetailMock.campaignId}/notifications/sent` +
      `?startDate=${startParam}&endDate=${endParam}`;

    mock
      .onGet(`/bff/v1/notifications/informal/campaigns/${campaignDetailMock.campaignId}`)
      .reply(200, campaignDetailMock);

    mock.onGet(/\/notifications\/sent\?/).reply(200, comunicationsList);

    await act(async () => {
      result = render(<CampaignDetail />, {
        route: `/campaigns/${campaignDetailMock.campaignId}`,
        path: '/campaigns/:id',
      });
    });

    await waitFor(() => {
      expect(result.getByTestId('campaignsList')).toBeInTheDocument();
    });

    expect(mock.history.get).toHaveLength(2);
    expect(mock.history.get[1].url).toBe(comunicationsListPath);

    const filterByOutcome = async (outcome: string, expectedUrl: string) => {
      const previousRequests = mock.history.get.length;

      fireEvent.mouseDown(
        result.getByTestId('communicationOutcome').querySelector('[role="combobox"]')!
      );

      const listbox = await result.findByRole('listbox');

      const outcomeOption = within(listbox).getByRole('option', {
        name: `detail.communications.outcomes.${outcome}`,
      });

      fireEvent.click(outcomeOption);

      const filterButton = result.getByRole('button', {
        name: 'button.filtra',
      });

      await waitFor(() => {
        expect(filterButton).toBeEnabled();
      });

      fireEvent.click(filterButton);

      await waitFor(() => {
        expect(mock.history.get).toHaveLength(previousRequests + 1);
      });

      expect(mock.history.get[previousRequests].url).toBe(expectedUrl);

      await waitFor(() => {
        expect(result.getByRole('button', { name: 'button.filtra' })).toBeDisabled();
      });
    };

    await filterByOutcome('paid', `${communicationsPath}&paid=true&size=10`);

    await filterByOutcome('viewed', `${communicationsPath}&viewed=true&paid=false&size=10`);

    await filterByOutcome(
      'delivered',
      `${communicationsPath}&viewed=false&delivered=true&paid=false&size=10`
    );

    await filterByOutcome('all', comunicationsListPath);
  });

  it('shows communications filters errors only after submit and does not apply invalid filters', async () => {
    mock
      .onGet(`/bff/v1/notifications/informal/campaigns/${campaignDetailMock.campaignId}`)
      .reply(200, campaignDetailMock);
    mock.onGet(comunicationsListPath).reply(200, comunicationsList);

    await act(async () => {
      result = render(<CampaignDetail />, {
        route: `/campaigns/${campaignDetailMock.campaignId}`,
        path: '/campaigns/:id',
      });
    });

    await waitFor(() => {
      expect(mock.history.get).toHaveLength(2);
    });

    const filterButton = result.getByRole('button', { name: 'button.filtra' });
    expect(filterButton).toBeDisabled();

    const recipientIdInput = result.getByLabelText('detail.communications.tax-id');
    const iunInput = result.getByLabelText('detail.communications.iun');
    fireEvent.change(recipientIdInput, { target: { value: 'A' } });
    fireEvent.change(iunInput, { target: { value: legalIun } });

    // filter button is enabled even if values are not valid and errors are not shown yet
    await waitFor(() => {
      expect(filterButton).toBeEnabled();
    });
    expect(result.queryByText('detail.communications.errors.tax-id')).not.toBeInTheDocument();
    expect(result.queryByText('filters.errors.iun')).not.toBeInTheDocument();

    fireEvent.click(filterButton);

    await waitFor(() => {
      expect(result.getByText('detail.communications.errors.tax-id')).toBeInTheDocument();
      expect(result.getByText('filters.errors.iun')).toBeInTheDocument();
    });
    expect(mock.history.get).toHaveLength(2);
    expect(filterButton).toBeEnabled();
    expect(result.getByRole('button', { name: 'button.annulla filtro' })).toBeDisabled();

    // editing a field hides its error
    fireEvent.change(recipientIdInput, { target: { value: 'AB' } });
    await waitFor(() => {
      expect(result.queryByText('detail.communications.errors.tax-id')).not.toBeInTheDocument();
    });
    expect(result.getByText('filters.errors.iun')).toBeInTheDocument();

    // pasting a value hides the field error too
    fireEvent.paste(iunInput, { clipboardData: { getData: () => ` ${informalIun} ` } });
    await waitFor(() => {
      expect(result.queryByText('filters.errors.iun')).not.toBeInTheDocument();
    });
    expect(iunInput).toHaveValue(informalIun);
  });

  it('removes communications filters from the empty state', async () => {
    const filteredComunicationsListPath = `/bff/v1/informal/campaigns/${campaignDetailMock.campaignId}/notifications/sent?startDate=${startParam}&endDate=${endParam}&iunMatch=${informalIun}&size=20&nextPagesKey=key-1`;
    const unfilteredComunicationsListPath = `/bff/v1/informal/campaigns/${campaignDetailMock.campaignId}/notifications/sent?startDate=${startParam}&endDate=${endParam}&size=20`;

    mock
      .onGet(`/bff/v1/notifications/informal/campaigns/${campaignDetailMock.campaignId}`)
      .reply(200, campaignDetailMock);
    mock
      .onGet(filteredComunicationsListPath)
      .reply(200, { resultsPage: [], moreResult: false, nextPagesKey: [] });
    mock.onGet(unfilteredComunicationsListPath).reply(200, comunicationsList);

    await act(async () => {
      result = render(<CampaignDetail />, {
        route: `/campaigns/${campaignDetailMock.campaignId}`,
        path: '/campaigns/:id',
        preloadedState: filteredState(campaignDetailMock.campaignId),
      });
    });

    const removeFiltersButton = await waitFor(() =>
      result.getByRole('button', { name: 'detail.communications.remove-filters' })
    );

    fireEvent.click(removeFiltersButton);

    await waitFor(() => {
      expect(mock.history.get).toHaveLength(3);
    });
    expect(mock.history.get[2].url).toBe(unfilteredComunicationsListPath);
    expect(result.getByLabelText('detail.communications.iun')).toHaveValue('');
    expect(result.getByTestId('cancelButton')).toBeDisabled();
  });
});
