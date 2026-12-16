import type { IDP } from '@pagopa/mui-italia';

import { OidcAuthorizeParams, OidcAuthorizeResponse } from '../../models/OneIdentity';
import { getConfiguration } from '../../services/configuration.service';

export const OneIdentityApi = {
  getIdps: async (): Promise<Array<IDP>> => {
    const { ONE_IDENTITY_BASE_URL } = getConfiguration();
    const [response, friendlyNames] = await Promise.all([
      fetch(`${ONE_IDENTITY_BASE_URL}/idps`),
      OneIdentityApi.getIdpFriendlyNames(),
    ]);
    const idps = (await response.json()) as Array<IDP>;

    return idps.map((idp) => ({
      ...idp,
      friendlyName: friendlyNames[idp.entityID] ?? idp.friendlyName,
    }));
  },
  getIdpFriendlyNames: async (): Promise<Record<string, string>> => {
    const { ONE_IDENTITY_CDN_URL } = getConfiguration();
    try {
      const response = await fetch(`${ONE_IDENTITY_CDN_URL}/assets/idpFriendlyNameList.json`);
      if (!response.ok) {
        return {};
      }
      return (await response.json()) as Record<string, string>;
    } catch {
      // friendly names are optional: fall back to the names returned by the idps endpoint
      return {};
    }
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
