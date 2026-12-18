import MockAdapter from 'axios-mock-adapter';
import { vi } from 'vitest';

import {
  A11yMessageAnnouncer,
  AppResponseMessage,
  ResponseEventDispatcher,
  formatToTimezoneString,
  tenYearsAgo,
  today,
} from '@pagopa-pn/pn-commons';
import { createMatchMedia, testInput } from '@pagopa-pn/pn-commons/src/test-utils';

import { errorMock } from '../../__mocks__/Errors.mock';
import { emptyNotificationsFromBe, notificationsDTO } from '../../__mocks__/Notifications.mock';
import { RenderResult, act, fireEvent, render, screen, waitFor } from '../../__test__/test-utils';
import { apiClient } from '../../api/apiClients';
import { PNRole } from '../../models/user';
import * as routes from '../../navigation/routes.const';
import { DASHBOARD_ACTIONS } from '../../redux/dashboard/actions';
import { ServerResponseErrorCode } from '../../utility/AppError/types';
import Dashboard from '../Dashboard.page';

describe('Dashboard Page', () => {
  let result: RenderResult;
  let mock: MockAdapter;
  const originalMatchMedia = globalThis.matchMedia;
  const originalResizeObserver = globalThis.ResizeObserver;

  const startParam = encodeURIComponent(formatToTimezoneString(tenYearsAgo));
  const endParam = encodeURIComponent(formatToTimezoneString(today));

  const notificationsPath = `/bff/v1/notifications/sent?startDate=${startParam}&endDate=${endParam}&size=10`;

  const timeoutErrorMock = {
    status: errorMock.status,
    data: {
      ...errorMock.data,
      errors: [
        {
          ...errorMock.data.errors[0],
          code: ServerResponseErrorCode.PN_DELIVERY_TIMEOUT,
        },
      ],
    },
  };

  // the result of a search is announced 800ms after the end of the loading
  const waitForAnnouncement = () =>
    act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 1000));
    });

  beforeAll(() => {
    mock = new MockAdapter(apiClient);
    globalThis.ResizeObserver = class {
      observe = vi.fn();
      unobserve = vi.fn();
      disconnect = vi.fn();
    };
  });

  afterEach(() => {
    mock.reset();
    vi.clearAllMocks();
  });

  afterAll(() => {
    mock.restore();
    globalThis.matchMedia = originalMatchMedia;
    globalThis.ResizeObserver = originalResizeObserver;
  });

  it('Dashboard without notifications, clicks on new notification inside empty state', async () => {
    mock.onGet(notificationsPath).reply(200, emptyNotificationsFromBe);
    await act(async () => {
      result = render(<Dashboard />);
    });
    expect(result.container).toHaveTextContent(/empty-state/);
    expect(mock.history.get).toHaveLength(1);
    expect(mock.history.get[0].url).toContain('/bff/v1/notifications/sent');
    const newNotificationBtn = result.queryByTestId('link-create-notification');
    fireEvent.click(newNotificationBtn!);
    await waitFor(() => {
      expect(result.router.state.location.pathname).toBe(routes.NUOVA_NOTIFICA);
    });
  });

  it('Dashboard without notifications, clicks on new notification button', async () => {
    mock.onGet(notificationsPath).reply(200, emptyNotificationsFromBe);
    await act(async () => {
      result = render(<Dashboard />);
    });
    expect(result.container).toHaveTextContent(/empty-state/);
    expect(mock.history.get).toHaveLength(1);
    expect(mock.history.get[0].url).toContain('/bff/v1/notifications/sent');
    const newNotificationBtn = result.queryByTestId('newNotificationBtn');
    expect(newNotificationBtn).toHaveTextContent('new-notification-button');
    fireEvent.click(newNotificationBtn!);
    await waitFor(() => {
      expect(result.router.state.location.pathname).toBe(routes.NUOVA_NOTIFICA);
    });
  });

  it('Dashboard without notifications, clicks on API KEYS page inside empty state', async () => {
    mock.onGet(notificationsPath).reply(200, emptyNotificationsFromBe);
    await act(async () => {
      result = render(<Dashboard />);
    });
    expect(result.container).toHaveTextContent(/empty-state/);
    expect(mock.history.get).toHaveLength(1);
    expect(mock.history.get[0].url).toContain('/bff/v1/notifications/sent');
    const apiKeysBtn = result.queryByTestId('link-api-keys');
    fireEvent.click(apiKeysBtn!);
    await waitFor(() => {
      expect(result.router.state.location.pathname).toBe(routes.API_KEYS);
    });
  });

  it('renders page', async () => {
    mock.onGet(notificationsPath).reply(200, notificationsDTO);

    await act(async () => {
      result = render(<Dashboard />);
    });

    expect(screen.getByRole('heading')).toHaveTextContent(/title/i);
    expect(mock.history.get).toHaveLength(1);
    expect(mock.history.get[0].url).toContain('/bff/v1/notifications/sent');

    const filterForm = result.getByTestId('filter-form');
    expect(filterForm).toBeInTheDocument();

    const notificationsTable = result.container.querySelector('table');
    expect(notificationsTable).toBeInTheDocument();

    const itemsPerPageSelector = result.queryByTestId('itemsPerPageSelector');
    expect(itemsPerPageSelector).toBeInTheDocument();

    const pageSelector = result.queryByTestId('pageSelector');
    expect(pageSelector).toBeInTheDocument();
  });

  it('announces the result of a new search, not the one shown when the page is opened', async () => {
    mock.onGet(/notifications/).reply(200, notificationsDTO);
    await act(async () => {
      result = render(
        <>
          <A11yMessageAnnouncer />
          <Dashboard />
        </>
      );
    });
    await waitForAnnouncement();
    expect(screen.queryByText(/filters.loading_completed/)).not.toBeInTheDocument();

    // change size
    fireEvent.click(result.getByTestId('itemsPerPageSelector').querySelector('button')!);
    fireEvent.click(screen.getAllByRole('menuitem')[1]);
    await waitFor(() => expect(mock.history.get).toHaveLength(2));
    await waitForAnnouncement();
    expect(screen.getByText(/filters.loading_completed_with_results/)).toBeInTheDocument();
  });

  it('change pagination', async () => {
    mock
      .onGet(notificationsPath)
      .reply(200, { ...notificationsDTO, resultsPage: [notificationsDTO.resultsPage[0]] });

    const notificationsPathWithSize = `/bff/v1/notifications/sent?startDate=${startParam}&endDate=${endParam}&size=20`;

    mock.onGet(notificationsPathWithSize).reply(200, notificationsDTO);
    await act(async () => {
      result = render(<Dashboard />);
    });
    expect(mock.history.get).toHaveLength(1);
    expect(mock.history.get[0].url).toContain('/bff/v1/notifications/sent');
    let rows = result.getAllByTestId('notificationsTable.body.row');
    expect(rows).toHaveLength(1);
    // change size
    const itemsPerPageSelector = result.getByTestId('itemsPerPageSelector');
    const itemsPerPageSelectorBtn = itemsPerPageSelector?.querySelector('button');
    fireEvent.click(itemsPerPageSelectorBtn!);
    const itemsPerPageList = screen.getAllByRole('menuitem');
    fireEvent.click(itemsPerPageList[1]);
    await waitFor(() => {
      expect(mock.history.get).toHaveLength(2);
      expect(mock.history.get[1].url).toContain('/bff/v1/notifications/sent');
    });
    rows = result.getAllByTestId('notificationsTable.body.row');
    expect(rows).toHaveLength(4);
  });

  it('changes page', async () => {
    mock
      .onGet(notificationsPath)
      .reply(200, { ...notificationsDTO, resultsPage: [notificationsDTO.resultsPage[0]] });

    const notificationsPathSecondPage = `/bff/v1/notifications/sent?startDate=${startParam}&endDate=${endParam}&size=10&nextPagesKey=${notificationsDTO.nextPagesKey[0]}`;

    mock
      .onGet(notificationsPathSecondPage)
      .reply(200, { ...notificationsDTO, resultsPage: [notificationsDTO.resultsPage[1]] });
    await act(async () => {
      result = render(<Dashboard />);
    });
    expect(mock.history.get).toHaveLength(1);
    expect(mock.history.get[0].url).toContain('/bff/v1/notifications/sent');
    let rows = result.getAllByTestId('notificationsTable.body.row');
    expect(rows).toHaveLength(1);
    expect(rows[0]).toHaveTextContent(notificationsDTO.resultsPage[0].iun);
    // change page
    const pageSelector = result.getByTestId('pageSelector');
    const pageButtons = pageSelector?.querySelectorAll('button');
    // the buttons are < 1 2 >
    fireEvent.click(pageButtons[2]);
    await waitFor(() => {
      expect(mock.history.get).toHaveLength(2);
      expect(mock.history.get[1].url).toContain('/bff/v1/notifications/sent');
    });
    rows = result.getAllByTestId('notificationsTable.body.row');
    expect(rows).toHaveLength(1);
    expect(rows[0]).toHaveTextContent(notificationsDTO.resultsPage[1].iun);
  });

  it('filter', async () => {
    mock.onGet(notificationsPath).reply(200, notificationsDTO);

    const notificationsPathFiltered = `/bff/v1/notifications/sent?startDate=${startParam}&endDate=${endParam}&recipientId=${notificationsDTO.resultsPage[0].recipients[0]}&size=10`;

    mock
      .onGet(notificationsPathFiltered)
      .reply(200, { ...notificationsDTO, resultsPage: [notificationsDTO.resultsPage[1]] });
    await act(async () => {
      result = render(<Dashboard />);
    });
    expect(mock.history.get).toHaveLength(1);
    expect(mock.history.get[0].url).toContain('/bff/v1/notifications/sent');
    let rows = result.getAllByTestId('notificationsTable.body.row');
    expect(rows).toHaveLength(4);
    rows?.forEach((row, index) => {
      expect(row).toHaveTextContent(notificationsDTO.resultsPage[index].iun);
    });
    // filter
    const form = result.container.querySelector('form') as HTMLFormElement;
    await testInput(form, 'recipientId', notificationsDTO.resultsPage[1].recipients[0]);
    const submitButton = form.querySelector(`button[type="submit"]`);
    expect(submitButton).toBeEnabled();
    fireEvent.click(submitButton!);
    await waitFor(() => {
      expect(mock.history.get).toHaveLength(2);
      expect(mock.history.get[1].url).toContain('/bff/v1/notifications/sent');
    });
    rows = result.getAllByTestId('notificationsTable.body.row');
    expect(rows).toHaveLength(1);
    expect(rows[0]).toHaveTextContent(notificationsDTO.resultsPage[1].iun);
  });

  it('keeps filters visible when active filter returns no notifications', async () => {
    mock.onGet(notificationsPath).reply(200, notificationsDTO);

    const filteredRecipient = notificationsDTO.resultsPage[0].recipients[0];
    const notificationsPathFiltered = `/bff/v1/notifications/sent?startDate=${startParam}&endDate=${endParam}&recipientId=${filteredRecipient}&size=10`;

    mock.onGet(notificationsPathFiltered).reply(200, emptyNotificationsFromBe);

    await act(async () => {
      result = render(<Dashboard />);
    });

    // apply filter
    const form = result.getByTestId('filter-form') as HTMLFormElement;
    await testInput(form, 'recipientId', filteredRecipient);

    const submitButton = form.querySelector('button[type="submit"]');
    expect(submitButton).toBeEnabled();
    fireEvent.click(submitButton!);

    await waitFor(() => {
      expect(mock.history.get).toHaveLength(2);
      expect(mock.history.get[1].url).toContain(`recipientId=${filteredRecipient}`);
    });

    // no notifications returned, but filters must remain visible
    expect(result.queryByTestId('filter-form')).toBeInTheDocument();
  });

  it('errors on api', async () => {
    mock.onGet(notificationsPath).reply(errorMock.status, errorMock.data);

    await act(async () => {
      result = render(
        <>
          <ResponseEventDispatcher />
          <AppResponseMessage />
          <Dashboard />
        </>
      );
    });

    expect(screen.getByText('empty-state.generic-error')).toBeInTheDocument();
    expect(screen.getByText('empty-state.generic-error-cta')).toBeInTheDocument();

    expect(
      screen.queryByTestId(`api-error-${DASHBOARD_ACTIONS.GET_SENT_NOTIFICATIONS}`)
    ).not.toBeInTheDocument();

    expect(screen.getByTestId('link-retry')).toBeInTheDocument();

    // filters should be hidden when there are no notifications
    expect(screen.queryByTestId('filter-form')).not.toBeInTheDocument();
  });

  it('shows timeout empty state when getSentNotifications times out', async () => {
    mock.onGet(notificationsPath).reply(timeoutErrorMock.status, timeoutErrorMock.data);

    await act(async () => {
      result = render(
        <>
          <ResponseEventDispatcher />
          <AppResponseMessage />
          <Dashboard />
        </>
      );
    });

    const statusApiErrorComponent = screen.queryByTestId(
      `api-error-${DASHBOARD_ACTIONS.GET_SENT_NOTIFICATIONS}`
    );
    expect(statusApiErrorComponent).not.toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText(/empty-state\.timeout/i)).toBeInTheDocument();
    });
  });

  it('does not crash when an active filter request times out', async () => {
    mock.onGet(notificationsPath).reply(200, notificationsDTO);

    const filteredRecipient = notificationsDTO.resultsPage[0].recipients[0];
    const notificationsPathFiltered = `/bff/v1/notifications/sent?startDate=${startParam}&endDate=${endParam}&recipientId=${filteredRecipient}&size=10`;

    mock.onGet(notificationsPathFiltered).reply(timeoutErrorMock.status, timeoutErrorMock.data);

    await act(async () => {
      result = render(
        <>
          <ResponseEventDispatcher />
          <AppResponseMessage />
          <Dashboard />
        </>
      );
    });

    // Dashboard initially renders notifications and filters
    expect(result.getByTestId('filter-form')).toBeInTheDocument();

    // Apply filter
    const form = result.getByTestId('filter-form') as HTMLFormElement;
    await testInput(form, 'recipientId', filteredRecipient);

    const submitButton = form.querySelector('button[type="submit"]');
    expect(submitButton).toBeEnabled();
    fireEvent.click(submitButton!);

    // Filtered request is performed
    await waitFor(() => {
      expect(mock.history.get).toHaveLength(2);
      expect(mock.history.get[1].url).toContain(`recipientId=${filteredRecipient}`);
    });

    // Timeout state is rendered without crashing the Dashboard
    await waitFor(() => {
      expect(screen.getByText(/empty-state\.timeout/i)).toBeInTheDocument();
    });
  });

  it('renders page - mobile', async () => {
    globalThis.matchMedia = createMatchMedia(800);
    mock.onGet(notificationsPath).reply(200, notificationsDTO);

    await act(async () => {
      result = render(<Dashboard />);
    });
    expect(screen.getByRole('heading')).toHaveTextContent(/title/i);
    expect(mock.history.get).toHaveLength(1);
    expect(mock.history.get[0].url).toContain('/bff/v1/notifications/sent');
    const filterForm = result.getByTestId('dialogToggle');
    expect(filterForm).toBeInTheDocument();
    const notificationsCards = result.getAllByTestId('mobileCards');
    expect(notificationsCards).toHaveLength(notificationsDTO.resultsPage.length);
    const itemsPerPageSelector = result.queryByTestId('itemsPerPageSelector');
    expect(itemsPerPageSelector).toBeInTheDocument();
    const pageSelector = result.queryByTestId('pageSelector');
    expect(pageSelector).toBeInTheDocument();
  });

  it('errors on api - mobile hides filter toggle', async () => {
    globalThis.matchMedia = createMatchMedia(800);
    mock.onGet(notificationsPath).reply(errorMock.status, errorMock.data);

    await act(async () => {
      result = render(
        <>
          <ResponseEventDispatcher />
          <AppResponseMessage />
          <Dashboard />
        </>
      );
    });

    expect(result.getByText('empty-state.generic-error')).toBeInTheDocument();
    expect(result.getByText('empty-state.generic-error-cta')).toBeInTheDocument();

    expect(
      screen.queryByTestId(`api-error-${DASHBOARD_ACTIONS.GET_SENT_NOTIFICATIONS}`)
    ).not.toBeInTheDocument();

    expect(screen.getByTestId('link-retry')).toBeInTheDocument();

    // On mobile filters are hidden when there are no notifications
    expect(screen.queryByTestId('dialogToggle')).not.toBeInTheDocument();
  });

  it('mobile: opens filters drawer and applies recipientId filter', async () => {
    globalThis.matchMedia = createMatchMedia(800);

    // initial call
    mock.onGet(notificationsPath).reply(200, notificationsDTO);

    // filtered call (recipientId)
    const filteredRecipient = notificationsDTO.resultsPage[1].recipients[0];
    const notificationsPathFiltered = `/bff/v1/notifications/sent?startDate=${startParam}&endDate=${endParam}&recipientId=${filteredRecipient}&size=10`;
    mock.onGet(notificationsPathFiltered).reply(200, {
      ...notificationsDTO,
      resultsPage: [notificationsDTO.resultsPage[1]],
    });

    await act(async () => {
      result = render(<Dashboard />);
    });

    // open filters drawer
    const toggleBtn = result.getByTestId('dialogToggleButton');
    fireEvent.click(toggleBtn);

    // fill and submit
    const form = await screen.findByTestId<HTMLFormElement>('filter-form');
    await testInput(form, 'recipientId', filteredRecipient);

    const submit = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
    expect(submit).toBeEnabled();
    fireEvent.click(submit);

    await waitFor(() => {
      expect(mock.history.get).toHaveLength(2);
      expect(mock.history.get[1].url).toContain('/bff/v1/notifications/sent');
      expect(mock.history.get[1].url).toContain(`recipientId=${filteredRecipient}`);
    });

    // drawer should close after submit
    await waitFor(() => {
      expect(screen.queryByTestId('filter-form')).not.toBeInTheDocument();
    });
  });

  it('should not display new notification and language settings buttons if user has role support', async () => {
    await act(async () => {
      result = render(<Dashboard />, {
        preloadedState: {
          userState: {
            user: {
              organization: {
                roles: [{ role: PNRole.SUPPORT }],
              },
            },
          },
        },
      });
    });

    const newNotificationBtn = result.queryByTestId('newNotificationBtn');
    const settingsLangBtn = result.queryByTestId('settingsLangBtn');
    expect(newNotificationBtn).not.toBeInTheDocument();
    expect(settingsLangBtn).not.toBeInTheDocument();
  });
});
