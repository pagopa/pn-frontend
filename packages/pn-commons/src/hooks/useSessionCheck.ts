import { useEffect } from 'react';

/* eslint-disable functional/no-let */
let interval: NodeJS.Timeout;

export const useSessionCheck = (timer: number, sessionExpiredCbk: () => void) => {
  const initSessionCheck = (expt: number) => {
    if (interval) {
      clearInterval(interval);
    }
    if (expt) {
      interval = setInterval(() => {
        if (isJwtExpired(expt)) {
          sessionExpiredCbk();
          clearInterval(interval);
        }
      }, timer);
    }
  };

  useEffect(
    () =>
      // cleanup function
      () => {
        if (interval) {
          clearInterval(interval);
        }
      },
    []
  );

  return initSessionCheck;
};

// exp in seconds (from JWT standard)
// a missing or invalid exp is considered expired
export const isJwtExpired = (exp?: number) => {
  if (exp === undefined || exp === null || !Number.isFinite(exp) || exp <= 0) {
    return true;
  }
  const now = new Date();
  const expireAt = new Date(0);
  expireAt.setUTCSeconds(exp);
  return now.getTime() >= expireAt.getTime();
};
