import { vi } from 'vitest';

import { IDPS_MOCK } from '../../../__mocks__/IDPS.mock';
import { OidcAuthorizeResponse } from '../../../models/OneIdentity';
import { OneIdentityApi } from '../OneIdentity.api';

describe('OneIdentity api tests', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('getIdps', () => {
    const mockFetch = (friendlyNamesResponse: Partial<Response> | Error) =>
      vi.spyOn(global, 'fetch').mockImplementation((url) => {
        if (String(url).endsWith('/idps')) {
          return Promise.resolve({ json: () => Promise.resolve(IDPS_MOCK) } as Response);
        }
        return friendlyNamesResponse instanceof Error
          ? Promise.reject(friendlyNamesResponse)
          : Promise.resolve(friendlyNamesResponse as Response);
      });

    it('returns list of IDPs with friendly names from the CDN', async () => {
      mockFetch({
        ok: true,
        json: () => Promise.resolve({ [IDPS_MOCK[0].entityID]: 'Fake IDP Name' }),
      });

      const res = await OneIdentityApi.getIdps();

      expect(fetch).toHaveBeenCalledWith('https://uat.oneid.pagopa.it/idps');
      expect(fetch).toHaveBeenCalledWith(
        'https://assets.uat.oneid.pagopa.it/assets/idpFriendlyNameList.json'
      );
      expect(res).toStrictEqual([{ ...IDPS_MOCK[0], friendlyName: 'Fake IDP Name' }]);
    });

    it('uses entityID when the IDP is missing from the friendly name list', async () => {
      mockFetch({ ok: true, json: () => Promise.resolve({}) });

      const res = await OneIdentityApi.getIdps();

      expect(res).toStrictEqual([{ ...IDPS_MOCK[0], friendlyName: IDPS_MOCK[0].entityID }]);
    });

    it('throws when the friendly name list is not available', async () => {
      mockFetch({ ok: false });
      await expect(OneIdentityApi.getIdps()).rejects.toThrow(
        'Error during IDP friendly names fetch'
      );

      mockFetch(new Error('network error'));
      await expect(OneIdentityApi.getIdps()).rejects.toThrow('network error');
    });
  });

  describe('authorize', () => {
    const mockResponse: OidcAuthorizeResponse = {
      location: 'https://idp.example.com/login?token=abc123',
    };

    it('calls the correct URL with entityId only', async () => {
      vi.spyOn(global, 'fetch').mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve(mockResponse),
      } as Response);

      const res = await OneIdentityApi.authorize({ entityId: 'spid-idp-test' });

      expect(fetch).toHaveBeenCalledWith(
        'https://mock-api-base-url/oidc/authorize?idp=spid-idp-test'
      );
      expect(res).toStrictEqual(mockResponse);
    });

    it('appends aar param when provided', async () => {
      vi.spyOn(global, 'fetch').mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve(mockResponse),
      } as Response);

      await OneIdentityApi.authorize({ entityId: 'spid-idp-test', aar: 'aar-token-123' });

      expect(fetch).toHaveBeenCalledWith(
        'https://mock-api-base-url/oidc/authorize?idp=spid-idp-test&aar=aar-token-123'
      );
    });

    it('appends retrievalId param when aar is not provided', async () => {
      vi.spyOn(global, 'fetch').mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve(mockResponse),
      } as Response);

      await OneIdentityApi.authorize({
        entityId: 'spid-idp-test',
        retrievalId: 'retrieval-id-456',
      });

      expect(fetch).toHaveBeenCalledWith(
        'https://mock-api-base-url/oidc/authorize?idp=spid-idp-test&retrievalId=retrieval-id-456'
      );
    });

    it('throws when response is not ok', async () => {
      vi.spyOn(global, 'fetch').mockResolvedValueOnce({
        ok: false,
      } as Response);

      await expect(OneIdentityApi.authorize({ entityId: 'spid-idp-test' })).rejects.toThrow(
        'Error during OIDC authorize'
      );
    });
  });
});
