import MockAdapter from 'axios-mock-adapter';
import { sub } from 'date-fns';
import { Route, Routes } from 'react-router-dom';
import { vi } from 'vitest';

import { AppRouteParams } from '@pagopa-pn/pn-commons';

import { userResponse } from '../../__mocks__/Auth.mock';
import { RenderResult, act, render, screen, waitFor } from '../../__test__/test-utils';
import { authClient } from '../../api/apiClients';
import { AUTH_TOKEN_EXCHANGE, FIMS_TOKEN_EXCHANGE, ONE_IDENTITY_TOKEN_EXCHANGE } from '../../api/auth/auth.routes';
import { SourceChannel } from '../../models/User';
import { AAR_UTM, UTM_KEY } from '../../utility/utm.utility';
import SessionGuard from '../SessionGuard';
import * as routes from '../routes.const';

const Guard = () => (
  <Routes>
    <Route element={<SessionGuard />}>
      <Route path="/" element={<div>Generic Page</div>} />
      <Route path="/mocked-route" element={<div>Mocked Page</div>} />
    </Route>
  </Routes>
);

const loginFlows = [
  { flow: 'SPID', params: 'token=some_token', url: AUTH_TOKEN_EXCHANGE() },
  { flow: 'FIMS', params: 'fimsToken=some_token', url: FIMS_TOKEN_EXCHANGE() },
  {
    flow: 'One Identity',
    params: 'code=valid_code&state=some_state',
    url: ONE_IDENTITY_TOKEN_EXCHANGE(),
  },
];

describe('SessionGuard Component', () => {
  let mock: MockAdapter;
  let result: RenderResult;
  const mockOpenFn = vi.fn();

  beforeAll(() => {
    mock = new MockAdapter(authClient);
    vi.stubGlobal('open', mockOpenFn);
  });

  afterEach(() => {
    mock.reset();
    vi.clearAllMocks();
  });

  afterAll(() => {
    mock.restore();
    vi.unstubAllGlobals();
  });

  // expected behavior: enters the app, does a navigate, launches sessionCheck, the user is deleted from redux
  it('session expired', async () => {
    const mockReduxState = {
      userState: { user: { ...userResponse, exp: 1 } },
    };

    await act(async () => {
      render(<Guard />, { preloadedState: mockReduxState });
    });
    const pageComponent = screen.queryByText('Generic Page');
    expect(pageComponent).toBeTruthy();
    await waitFor(() => {
      const logoutComponent = screen.queryByTestId('session-modal');
      expect(logoutComponent).toBeTruthy();
      const logoutTitleComponent = screen.queryByText('leaving-app.title');
      expect(logoutTitleComponent).toBeTruthy();
    });
  });

  // expected behavior: enters the app, doesn't navigate
  it('no spid token - anonymous access', async () => {
    await act(async () => {
      render(<Guard />);
    });
    expect(mockOpenFn).toHaveBeenCalledTimes(1);
    expect(mockOpenFn).toHaveBeenCalledWith(`${routes.LOGOUT}`, '_self');
  });

  // expected behavior: doesn't enter the app, shows the error message linked to the exchangeToken
  it('exchange token error (403)', async () => {
    mock.onPost(AUTH_TOKEN_EXCHANGE()).reply(403, {
      authorizationToken: '403_token',
    });
    await act(async () => {
      render(<Guard />, { route: '/#token=403_token' });
    });
    expect(mock.history.post).toHaveLength(1);
    expect(mock.history.post[0].url).toBe(AUTH_TOKEN_EXCHANGE());
    expect(JSON.parse(mock.history.post[0].data)).toStrictEqual({
      authorizationToken: '403_token',
    });
    const logoutComponent = screen.queryByTestId('session-modal');
    expect(logoutComponent).toBeTruthy();
    const logoutTitleComponent = screen.queryByText('leaving-app.title');
    expect(logoutTitleComponent).toBeNull();
  });

  // expected behavior: doesn't enter the app, shows the page not_accessible for error 451
  it('exchange token error (451)', async () => {
    mock.onPost(AUTH_TOKEN_EXCHANGE()).reply(451, {
      authorizationToken: '451_token',
    });
    await act(async () => {
      result = render(<Guard />, { route: '/#token=451_token' });
    });
    expect(mock.history.post).toHaveLength(1);
    expect(mock.history.post[0].url).toBe(AUTH_TOKEN_EXCHANGE());
    expect(JSON.parse(mock.history.post[0].data)).toStrictEqual({
      authorizationToken: '451_token',
    });
    await waitFor(() => {
      expect(result.router.state.location.pathname).toBe(routes.NOT_ACCESSIBLE);
      expect(result.router.state.historyAction).toBe('REPLACE');
    });
  });

  it('token-exchange user validation failed', async () => {
    const invalidUserResponse = {
      ...userResponse,
      fiscal_number: '@TSTUTN00A11A001P',
    };

    mock.onPost(AUTH_TOKEN_EXCHANGE()).reply(200, invalidUserResponse);

    await act(async () => {
      result = render(<Guard />, { route: '/#token=validation_error_token' });
    });

    expect(mock.history.post).toHaveLength(1);
    expect(mock.history.post[0].url).toBe(AUTH_TOKEN_EXCHANGE());
    expect(JSON.parse(mock.history.post[0].data)).toStrictEqual({
      authorizationToken: 'validation_error_token',
    });

    await waitFor(() => {
      expect(result.router.state.location.pathname).toBe(routes.NOT_ACCESSIBLE);
      expect(result.router.state.location.search).toBe('?reason=user-validation-failed');
      expect(result.router.state.historyAction).toBe('REPLACE');
    });
  });

  // expected behavior: enters the app
  it('user logged in - TOS accepted', async () => {
    mock
      .onPost(AUTH_TOKEN_EXCHANGE(), { authorizationToken: '200_token' })
      .reply(200, userResponse);
    await act(async () => {
      render(<Guard />, { route: '/?greet=hola&foo=bar#token=200_token' });
    });
    await waitFor(() => {
      expect(mock.history.post).toHaveLength(1);
      expect(mock.history.post[0].url).toBe(AUTH_TOKEN_EXCHANGE());
      expect(JSON.parse(mock.history.post[0].data)).toStrictEqual({
        authorizationToken: '200_token',
      });
    });
    const pageComponent = screen.queryByText('Generic Page');
    expect(pageComponent).toBeTruthy();
  });

  it('FIMS token exchange - successful', async () => {
    const fimsToken = 'mocked-fims-token';
    const fimsUserResponse = {
      ...userResponse,
      source: {
        channel: SourceChannel.WEB,
        details: 'FIMS',
      },
    };

    mock
      .onPost(FIMS_TOKEN_EXCHANGE(), { authorizationToken: fimsToken })
      .reply(200, fimsUserResponse);

    await act(async () => {
      result = render(<Guard />, {
        route: `/?utm_source=ioapp&utm_medium=app&utm_campaign=visita_send#fimsToken=${fimsToken}`,
      });
    });

    await waitFor(() => {
      expect(mock.history.post).toHaveLength(1);
      expect(mock.history.post[0].url).toBe(FIMS_TOKEN_EXCHANGE());
      expect(JSON.parse(mock.history.post[0].data)).toStrictEqual({
        authorizationToken: fimsToken,
      });
    });

    const pageComponent = screen.queryByText('Generic Page');
    expect(pageComponent).toBeTruthy();

    await waitFor(() => {
      expect(result.router.state.location.search).toBe(
        '?utm_source=ioapp&utm_medium=app&utm_campaign=visita_send'
      );
      expect(result.router.state.location.hash).toBe('');
    });
  });

  it('FIMS token exchange - error', async () => {
    const fimsToken = '403-fims-token';

    mock.onPost(FIMS_TOKEN_EXCHANGE()).reply(403, { authorizationToken: fimsToken });

    await act(async () => {
      result = render(<Guard />, {
        route: `/#fimsToken=${fimsToken}`,
      });
    });

    await waitFor(() => {
      expect(mock.history.post).toHaveLength(1);
      expect(mock.history.post[0].url).toBe(FIMS_TOKEN_EXCHANGE());
      expect(JSON.parse(mock.history.post[0].data)).toStrictEqual({
        authorizationToken: fimsToken,
      });
    });

    expect(result.router.state.location.hash).toBe('');

    const logoutComponent = screen.queryByTestId('session-modal');
    expect(logoutComponent).toBeTruthy();
    const logoutTitleComponent = screen.queryByText('leaving-app.title');
    expect(logoutTitleComponent).toBeNull();
  });

  // expected behavior: enters the app with session token already present
  it('reload - session token already present', async () => {
    const mockReduxState = {
      userState: { user: userResponse },
    };
    await act(async () => {
      render(<Guard />, { preloadedState: mockReduxState, route: ['/', '/mocked-route'] });
    });
    await waitFor(() => {
      const pageComponent = screen.queryByText('Mocked Page');
      expect(pageComponent).toBeTruthy();
    });
  });

  // expected behavior: enters the app, exp token -> logout message, redirects to LOGOUT
  it('logout', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });

    const exp = sub(new Date(), { minutes: 5 }).getTime() / 1000;
    const mockReduxState = {
      userState: { user: { ...userResponse, exp } },
    };

    await act(async () => {
      render(<Guard />, { preloadedState: mockReduxState });
    });

    await waitFor(() => {
      const logoutComponent = screen.queryByTestId('session-modal');
      expect(logoutComponent).toBeTruthy();
      const logoutTitleComponent = screen.queryByText('leaving-app.title');
      expect(logoutTitleComponent).toBeTruthy();
    });

    await act(async () => {
      await vi.advanceTimersByTimeAsync(2500);
      expect(mock.history.post).toHaveLength(0);
    });
    expect(mockOpenFn).toHaveBeenCalledWith(routes.LOGOUT, '_self');
    vi.useRealTimers();
  });

  it('One Identity Exchange Token - successful exchange token', async () => {
    mock.onPost(ONE_IDENTITY_TOKEN_EXCHANGE()).reply(200, userResponse);
    await act(async () => {
      render(<Guard />, {
        route: '/#code=valid_code&state=some_state',
      });
    });
    expect(mock.history.post).toHaveLength(1);
    expect(mock.history.post[0].url).toBe(ONE_IDENTITY_TOKEN_EXCHANGE());
    expect(JSON.parse(mock.history.post[0].data)).toStrictEqual({
      code: 'valid_code',
      state: 'some_state',
    });
  });

  it.each(loginFlows)('$flow - removes only the login params from the url', async ({ params, url }) => {
    mock.onPost(url).reply(200, userResponse);
    await act(async () => {
      result = render(<Guard />, {
        route: `/mocked-route?utm_source=source#${params}&lang=it`,
      });
    });
    expect(mock.history.post).toHaveLength(1);
    expect(mock.history.post[0].url).toBe(url);
    expect(result.router.state.location.pathname).toBe('/mocked-route');
    expect(result.router.state.location.search).toBe('?utm_source=source');
    expect(result.router.state.location.hash).toBe('#lang=it');
    expect(result.router.state.historyAction).toBe('REPLACE');
    expect(screen.queryByText('Mocked Page')).toBeTruthy();
  });

  it.each(loginFlows)('$flow - removes the login params before the api replies', async ({ params, url }) => {
    mock.onPost(url).reply(() => new Promise(() => {}));
    await act(async () => {
      result = render(<Guard />, { route: `/#${params}` });
    });
    expect(mock.history.post).toHaveLength(1);
    expect(result.router.state.location.hash).toBe('');
  });

  // expected behavior: the login params in the url take priority over the existing session
  it.each(loginFlows)(
    '$flow - user already logged in, replaces the session with the new login',
    async ({ params, url }) => {
      const newUser = {
        ...userResponse,
        sessionToken: 'new-session-token',
        uid: 'b7d2461e-2e7a-4310-9cf9-42ef69d80e80',
        name: 'Nuovo Utente',
      };
      mock.onPost(url).reply(200, newUser);
      await act(async () => {
        result = render(<Guard />, {
          preloadedState: { userState: { user: userResponse } },
          route: `/#${params}`,
        });
      });
      expect(mock.history.post).toHaveLength(1);
      expect(mock.history.post[0].url).toBe(url);
      expect(result.testStore.getState().userState.user).toStrictEqual(newUser);
      expect(JSON.parse(sessionStorage.getItem('user')!)).toStrictEqual(newUser);
      expect(screen.queryByText('Generic Page')).toBeTruthy();
      expect(mockOpenFn).not.toHaveBeenCalled();
    }
  );

  it('One Identity Exchange Token - navigates to aar param when aar is returned', async () => {
    mock.onPost(ONE_IDENTITY_TOKEN_EXCHANGE()).reply(200, { ...userResponse, aar: 'mock-aar-value' });
    await act(async () => {
      result = render(<Guard />, { route: '/#code=valid_code&state=some_state' });
    });
    expect(mock.history.post).toHaveLength(1);
    await waitFor(() => {
      expect(result.router.state.location.search).toBe(`?${AppRouteParams.AAR}=mock-aar-value`);
      expect(result.router.state.historyAction).toBe('REPLACE');
    });
  });

  it('One Identity Exchange Token - navigates to retrievalId param when retrievalId is returned', async () => {
    mock
      .onPost(ONE_IDENTITY_TOKEN_EXCHANGE())
      .reply(200, { ...userResponse, retrievalId: 'mock-retrieval-id' });
    await act(async () => {
      result = render(<Guard />, { route: '/#code=valid_code&state=some_state' });
    });
    expect(mock.history.post).toHaveLength(1);
    await waitFor(() => {
      expect(result.router.state.location.search).toBe(
        `?${AppRouteParams.RETRIEVAL_ID}=mock-retrieval-id`
      );
      expect(result.router.state.historyAction).toBe('REPLACE');
    });
  });

  it('One Identity Exchange Token - error (403)', async () => {
    mock.onPost(ONE_IDENTITY_TOKEN_EXCHANGE()).reply(403, {
      code: '403_code',
      state: 'some_state',
    });
    await act(async () => {
      render(<Guard />, {
        route: '/#code=403_code&state=some_state',
      });
    });
    expect(mock.history.post).toHaveLength(1);
    expect(mock.history.post[0].url).toBe(ONE_IDENTITY_TOKEN_EXCHANGE());
    expect(JSON.parse(mock.history.post[0].data)).toStrictEqual({
      code: '403_code',
      state: 'some_state',
    });
    const logoutComponent = screen.queryByTestId('session-modal');
    expect(logoutComponent).toBeTruthy();
    const logoutTitleComponent = screen.queryByText('leaving-app.title');
    expect(logoutTitleComponent).toBeNull();
  });

  it('One Identity Exchange Token - error (451)', async () => {
    mock.onPost(ONE_IDENTITY_TOKEN_EXCHANGE()).reply(451, {
      code: '451_code',
      state: 'some_state',
    });
    await act(async () => {
      result = render(<Guard />, {
        route: '/#code=451_code&state=some_state',
      });
    });
    expect(mock.history.post).toHaveLength(1);
    expect(mock.history.post[0].url).toBe(ONE_IDENTITY_TOKEN_EXCHANGE());
    expect(JSON.parse(mock.history.post[0].data)).toStrictEqual({
      code: '451_code',
      state: 'some_state',
    });
    await waitFor(() => {
      expect(result.router.state.location.pathname).toBe(routes.NOT_ACCESSIBLE);
      expect(result.router.state.historyAction).toBe('REPLACE');
    });
  });

  it('One Identity Exchange Token - user validation failed', async () => {
    const invalidUserResponse = {
      ...userResponse,
      fiscal_number: '@TSTUTN00A11A001P',
    };

    mock.onPost(ONE_IDENTITY_TOKEN_EXCHANGE()).reply(200, invalidUserResponse);

    await act(async () => {
      result = render(<Guard />, {
        route: '/#code=some_code&state=some_state',
      });
    });

    expect(mock.history.post).toHaveLength(1);
    expect(mock.history.post[0].url).toBe(ONE_IDENTITY_TOKEN_EXCHANGE());
    expect(JSON.parse(mock.history.post[0].data)).toStrictEqual({
      code: 'some_code',
      state: 'some_state',
    });

    await waitFor(() => {
      expect(result.router.state.location.pathname).toBe(routes.NOT_ACCESSIBLE);
      expect(result.router.state.location.search).toBe('?reason=user-validation-failed');
      expect(result.router.state.historyAction).toBe('REPLACE');
    });
  });

  it("One Identity Exchange Token - missing params in url doesn't call the api", async () => {
    await act(async () => {
      render(<Guard />, { route: '/#code=some_code' });
    });

    expect(mock.history.post).toHaveLength(0);
  });

  it('One Identity Exchange Token - logout redirects to LOGOUT', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });

    const exp = sub(new Date(), { minutes: 5 }).getTime() / 1000;
    mock.onPost(ONE_IDENTITY_TOKEN_EXCHANGE()).reply(200, { ...userResponse, exp });

    await act(async () => {
      render(<Guard />, {
        route: '/#code=valid_code&state=some_state',
      });
    });

    await waitFor(() => {
      const logoutComponent = screen.queryByTestId('session-modal');
      expect(logoutComponent).toBeTruthy();
    });

    await act(async () => {
      await vi.advanceTimersByTimeAsync(2500);
    });
    expect(mockOpenFn).toHaveBeenCalledWith(routes.LOGOUT, '_self');
    vi.useRealTimers();
  });

  it('should preserve aar param and inject UTMs when redirecting a non-logged user to login', async () => {
    await act(async () => {
      render(<Guard />, { route: `/?${AppRouteParams.AAR}=mocked-qr-code` });
    });

    await waitFor(() => {
      expect(mockOpenFn).toHaveBeenCalledTimes(1);
    });

    const [redirectUrl, target] = mockOpenFn.mock.calls[0];
    expect(target).toBe('_self');

    const parsed = new URL(redirectUrl, 'https://test.pagopa.it');

    expect(parsed.pathname).toBe('/auth/logout');
    expect(parsed.searchParams.get(AppRouteParams.AAR)).toBe('mocked-qr-code');
    expect(parsed.searchParams.get(UTM_KEY.CAMPAIGN)).toBe(AAR_UTM[UTM_KEY.CAMPAIGN]);
    expect(parsed.searchParams.get(UTM_KEY.SOURCE)).toBe(AAR_UTM[UTM_KEY.SOURCE]);
    expect(parsed.searchParams.get(UTM_KEY.MEDIUM)).toBe(AAR_UTM[UTM_KEY.MEDIUM]);
  });
});
