import { isJwtExpired } from '../hooks/useSessionCheck';

/* eslint-disable functional/no-let */
let logoutInProgress = false;

type LogoutParams = {
  /** session token of the logged user (may be empty/undefined) */
  sessionToken?: string;
  /** expiration of the session token, in seconds (JWT standard) */
  exp?: number;
  /** calls the logout API (invalidates the session token on the backend) */
  callLogoutApi: (sessionToken: string) => Promise<unknown>;
  /** local cleanup and redirect: always executed, even if the API is skipped or fails */
  onLogoutCompleted: () => void;
};

/**
 * Common logout procedure, for both manual (button) and automatic (inactivity, session expired, 403) logout.
 * - the logout API is called only if the session token is present and not expired;
 * - only one logout procedure at a time is allowed: further calls (e.g. repeated clicks, timer ticks,
 *   multiple 403 errors) are ignored. The lock is never released because the logout always ends
 *   with a full page redirect;
 * - local cleanup and redirect are always performed, even if the API call fails.
 */
export const performLogout = async ({
  sessionToken,
  exp,
  callLogoutApi,
  onLogoutCompleted,
}: LogoutParams): Promise<void> => {
  if (logoutInProgress) {
    return;
  }
  logoutInProgress = true;
  try {
    if (sessionToken && !isJwtExpired(exp)) {
      await callLogoutApi(sessionToken);
    }
  } catch (e) {
    const error = e as { code?: string; response?: { status?: number } } | undefined;
    console.log('Error during logout', { code: error?.code, status: error?.response?.status });
  } finally {
    onLogoutCompleted();
  }
};

/**
 * Only for test purposes: reset the logout lock.
 */
export const resetLogoutLock = () => {
  logoutInProgress = false;
};
