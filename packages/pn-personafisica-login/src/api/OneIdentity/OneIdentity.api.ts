import type { IDP } from '@pagopa/mui-italia';

import { OidcAuthorizeParams, OidcAuthorizeResponse } from '../../models/OneIdentity';
import { getConfiguration } from '../../services/configuration.service';

export const OneIdentityApi = {
  getIdps: async (): Promise<{ idps: Array<IDP>; displayNames?: Record<string, string> }> => {
    const { ONE_IDENTITY_BASE_URL, ONE_IDENTITY_CDN_URL } = getConfiguration();
    const [idps, displayNames] = await Promise.all([
      fetch(`${ONE_IDENTITY_BASE_URL}/idps`).then((response) => {
        if (!response.ok) {
          throw new Error('Error fetching IDPs');
        }
        return response.json();
      }),
      fetch(`${ONE_IDENTITY_CDN_URL}/assets/idpFriendlyNameList.json`)
        .then((response) => {
          if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
          }
          return response.json();
        })
        .catch(() => {
          console.warn('Error fetching IDP display names');
          return undefined;
        }),
    ]);

    return { idps, displayNames };
  },
  authorize: async ({
    entityId,
    aar,
    retrievalId,
  }: OidcAuthorizeParams): Promise<OidcAuthorizeResponse> => {
    const { API_BASE_URL } = getConfiguration();
    const params = new URLSearchParams({ idp: entityId });

    if (aar) {
      params.set('aar', aar);
    } else if (retrievalId) {
      params.set('retrievalId', retrievalId);
    }

    const response = await fetch(`${API_BASE_URL}oidc/authorize?${params.toString()}`);

    if (!response.ok) {
      throw new Error('Error during OIDC authorize');
    }

    return response.json() as Promise<OidcAuthorizeResponse>;
  },
};
