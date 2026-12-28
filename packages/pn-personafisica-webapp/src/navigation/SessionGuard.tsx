/* eslint-disable functional/immutable-data */
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';

import {
  AppResponsePublisher,
  AppRouteParams,
  InactivityHandler,
  LoadingPage,
  SessionModal,
  adaptedTokenExchangeError,
  performLogout,
  useErrors,
  useSessionCheck,
} from '@pagopa-pn/pn-commons';

import { useRapidAccessParam } from '../hooks/useRapidAccessParam';
import { PFEventsType } from '../models/PFEventsType';
import {
  FimsTokenExchangeRequest,
  OneIdentityExchangeCodeBody,
  TokenExchangeRequest,
} from '../models/User';
import {
  apiLogout,
  exchangeFimsToken,
  exchangeOneIdentityCode,
  exchangeToken,
} from '../redux/auth/actions';
import { resetState as resetUserState, setIsFreshLogin } from '../redux/auth/reducers';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { resetState as resetGeneralState } from '../redux/sidemenu/reducers';
import { RootState } from '../redux/store';
import { getConfiguration } from '../services/configuration.service';
import PFEventStrategyFactory from '../utility/MixpanelUtils/PFEventStrategyFactory';
import { AAR_UTM, buildSearchWithUtm } from '../utility/utm.utility';
import { getOneIdentityLoginSource, goToLoginPortal } from './navigation.utility';
import * as routes from './routes.const';

const LOGIN_HASH_PARAMS = ['token', 'fimsToken', 'code', 'state'];

const SessionGuard = () => {
  const location = useLocation();
  const dispatch = useAppDispatch();
  const rapidAccess = useRapidAccessParam();
  const { loading } = useAppSelector((state: RootState) => state.userState);
  const { sessionToken, exp } = useAppSelector((state: RootState) => state.userState.user);
  const navigate = useNavigate();
  const { WORK_IN_PROGRESS, INACTIVITY_HANDLER_MINUTES } = getConfiguration();
  const sessionCheck = useSessionCheck(200, () => sessionCheckCallback());
  const { t } = useTranslation(['common']);
  const { hasSpecificStatusError } = useErrors();
  const hasAnyForbiddenError = hasSpecificStatusError(403);

  const aarSearchWithUtm =
    rapidAccess?.[0] === AppRouteParams.AAR
      ? buildSearchWithUtm(location.search, AAR_UTM, { avoidOverride: true })
      : null;

  const [modalData, setModalData] = useState({
    open: false,
    title: '',
    message: '',
  });

  const hashParams = new URLSearchParams(location.hash.substring(1)); // https://github.com/remix-run/history/blob/main/docs/api-reference.md#location.hash

  const spidToken = hashParams.get('token');
  const fimsToken = hashParams.get('fimsToken');

  // Get One Identity params from URL hash
  const code = hashParams.get('code');
  const state = hashParams.get('state');

  const handleTokenExchangeError = (error: any) => {
    const adaptedError = adaptedTokenExchangeError(error);
    if (adaptedError.response.status === 451 || WORK_IN_PROGRESS) {
      navigate({ pathname: routes.NOT_ACCESSIBLE }, { replace: true });
      return;
    }
    if (adaptedError.code === 'USER_VALIDATION_FAILED') {
      navigate(
        {
          pathname: routes.NOT_ACCESSIBLE,
          search: '?reason=user-validation-failed',
        },
        { replace: true }
      );
      return;
    }
    setModalData({
      open: true,
      title: adaptedError.response.customMessage.title,
      message: adaptedError.response.customMessage.message,
    });
  };

  const performExchangeToken = async (token: TokenExchangeRequest) => {
    AppResponsePublisher.error.subscribe('exchangeToken', manageUnforbiddenError);
    try {
      const user = await dispatch(exchangeToken(token)).unwrap();
      dispatch(setIsFreshLogin(true));
      sessionCheck(user.exp);
    } catch (error) {
      handleTokenExchangeError(error);
    }
  };

  const performFimsTokenExchange = async (token: FimsTokenExchangeRequest) => {
    AppResponsePublisher.error.subscribe('exchangeFimsToken', manageUnforbiddenError);

    try {
      const user = await dispatch(exchangeFimsToken(token)).unwrap();
      dispatch(setIsFreshLogin(true));
      sessionCheck(user.exp);
    } catch (error) {
      handleTokenExchangeError(error);
    }
  };

  // Remove the login params from the URL before the exchange, so that a page refresh
  // relies on the existing session instead of trying to exchange them again
  const removeLoginParams = () => {
    const params = new URLSearchParams(location.hash.substring(1));
    LOGIN_HASH_PARAMS.forEach((param) => params.delete(param));
    navigate(
      { pathname: location.pathname, search: location.search, hash: params.toString() },
      { replace: true }
    );
  };

  const performOneIdentityTokenExchange = async (
    exchangeCodeParams: OneIdentityExchangeCodeBody
  ) => {
    AppResponsePublisher.error.subscribe('exchangeTokenOneIdentity', manageUnforbiddenError);
    try {
      const response = await dispatch(exchangeOneIdentityCode(exchangeCodeParams)).unwrap();
      dispatch(setIsFreshLogin(true));
      sessionCheck(response.exp);

      PFEventStrategyFactory.triggerEvent(PFEventsType.SEND_LOGIN_METHOD, {
        entityID: response.idp,
      });

      const rapidAccessSource = getOneIdentityLoginSource(response);

      if (rapidAccessSource) {
        const params = new URLSearchParams(location.search);
        params.set(rapidAccessSource[0], rapidAccessSource[1]);
        navigate({ search: `?${params.toString()}` }, { replace: true });
      }
    } catch (error) {
      handleTokenExchangeError(error);
    }
  };

  const sessionCheckCallback = () => {
    setModalData({
      open: true,
      title: t('leaving-app.title'),
      message: t('leaving-app.message'),
    });
  };

  const manageUnforbiddenError = (e: any) => {
    if (e.status === 451) {
      // error toast must not be shown
      return false;
    }
    return true;
  };

  const exit = () =>
    performLogout({
      sessionToken,
      exp,
      callLogoutApi: (token) => dispatch(apiLogout(token)),
      onLogoutCompleted: () => {
        dispatch(resetUserState());
        dispatch(resetGeneralState());
        goToLoginPortal({ search: location.search });
      },
    });

  useEffect(() => {
    if (fimsToken) {
      removeLoginParams();
      void performFimsTokenExchange({ fimsToken });
    } else if (spidToken) {
      removeLoginParams();
      void performExchangeToken({ spidToken, rapidAccess });
    } else if (code && state) {
      removeLoginParams();
      void performOneIdentityTokenExchange({ code, state });
    } else if (sessionToken) {
      sessionCheck(exp);
      if (aarSearchWithUtm) {
        navigate(
          { pathname: location.pathname, search: aarSearchWithUtm, hash: location.hash },
          { replace: true }
        );
      }
    } else {
      goToLoginPortal({
        rapidAccess,
        search: aarSearchWithUtm ?? location.search,
      });
    }

    return () => {
      AppResponsePublisher.error.unsubscribe('exchangeToken', manageUnforbiddenError);
      AppResponsePublisher.error.unsubscribe('exchangeFimsToken', manageUnforbiddenError);
      AppResponsePublisher.error.unsubscribe('exchangeTokenOneIdentity', manageUnforbiddenError);
    };
  }, []);

  useEffect(() => {
    if (hasAnyForbiddenError) {
      void exit();
    }
  }, [hasAnyForbiddenError]);

  return (
    <>
      {loading ? (
        <LoadingPage renderType="whole" />
      ) : (
        <>
          <SessionModal {...modalData} handleClose={() => exit()} initTimeout />
          <InactivityHandler
            inactivityTimer={INACTIVITY_HANDLER_MINUTES * 60 * 1000}
            onTimerExpired={() => exit()}
          />
          <Outlet />
        </>
      )}
    </>
  );
};

export default SessionGuard;
