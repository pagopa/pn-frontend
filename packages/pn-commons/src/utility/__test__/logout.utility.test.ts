import { vi } from 'vitest';

import { performLogout, resetLogoutLock } from '../logout.utility';

const nowInSeconds = () => Math.floor(Date.now() / 1000);

describe('logout utility', () => {
  const callLogoutApi = vi.fn();
  const onLogoutCompleted = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    callLogoutApi.mockResolvedValue(undefined);
    resetLogoutLock();
  });

  it('calls the logout api when the token is valid', async () => {
    await performLogout({
      sessionToken: 'token',
      exp: nowInSeconds() + 3600,
      callLogoutApi,
      onLogoutCompleted,
    });
    expect(callLogoutApi).toHaveBeenCalledTimes(1);
    expect(callLogoutApi).toHaveBeenCalledWith('token');
    expect(onLogoutCompleted).toHaveBeenCalledTimes(1);
  });

  it('does not call the logout api when the token is expired', async () => {
    await performLogout({
      sessionToken: 'token',
      exp: nowInSeconds() - 10,
      callLogoutApi,
      onLogoutCompleted,
    });
    expect(callLogoutApi).not.toHaveBeenCalled();
    expect(onLogoutCompleted).toHaveBeenCalledTimes(1);
  });

  it('does not call the logout api when the token is missing', async () => {
    await performLogout({
      sessionToken: '',
      exp: nowInSeconds() + 3600,
      callLogoutApi,
      onLogoutCompleted,
    });
    expect(callLogoutApi).not.toHaveBeenCalled();
    expect(onLogoutCompleted).toHaveBeenCalledTimes(1);
  });

  it.each([undefined, 0, Number.NaN])(
    'does not call the logout api when the expiration is invalid (%s)',
    async (exp) => {
      await performLogout({ sessionToken: 'token', exp, callLogoutApi, onLogoutCompleted });
      expect(callLogoutApi).not.toHaveBeenCalled();
      expect(onLogoutCompleted).toHaveBeenCalledTimes(1);
    }
  );

  it('performs local cleanup and redirect even if the logout api fails', async () => {
    callLogoutApi.mockRejectedValue(new Error('403'));
    await performLogout({
      sessionToken: 'token',
      exp: nowInSeconds() + 3600,
      callLogoutApi,
      onLogoutCompleted,
    });
    expect(callLogoutApi).toHaveBeenCalledTimes(1);
    expect(onLogoutCompleted).toHaveBeenCalledTimes(1);
  });

  it('allows only one logout at a time', async () => {
    const params = {
      sessionToken: 'token',
      exp: nowInSeconds() + 3600,
      callLogoutApi,
      onLogoutCompleted,
    };
    await Promise.all([performLogout(params), performLogout(params), performLogout(params)]);
    await performLogout(params);
    expect(callLogoutApi).toHaveBeenCalledTimes(1);
    expect(onLogoutCompleted).toHaveBeenCalledTimes(1);
  });
});
