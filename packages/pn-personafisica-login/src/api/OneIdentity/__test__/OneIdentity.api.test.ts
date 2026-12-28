import { vi } from 'vitest';

import { IDPS_MOCK } from '../../../__mocks__/IDPS.mock';
import { OidcAuthorizeResponse } from '../../../models/OneIdentity';
import { OneIdentityApi } from '../OneIdentity.api';

describe('OneIdentity api tests', () => {
  const fetchMock = vi.fn<typeof fetch>();

  beforeEach(() => {
    vi.stubGlobal('fetch', fetchMock);
  });

  afterEach(() => {
    fetchMock.mockReset();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  describe('getIdps', () => {
    const displayNames = { [IDPS_MOCK[0].entityID]: 'Fake IDP Name' };

    const okResponse = (body: unknown) =>
      ({ ok: true, json: () => Promise.resolve(body) }) as Response;

    const mockFetch = ({
      idps = okResponse(IDPS_MOCK),
      displayNames: displayNamesResponse = okResponse(displayNames),
    }: {
      idps?: Partial<Response> | Error;
      displayNames?: Partial<Response> | Error;
    }) =>
      fetchMock.mockImplementation((url) => {
        const response = String(url).endsWith('/idps') ? idps : displayNamesResponse;
        return response instanceof Error
          ? Promise.reject(response)
          : Promise.resolve(response as Response);
      });

    it('returns IDPs and display names', async () => {
      mockFetch({});

      const res = await OneIdentityApi.getIdps();

      expect(fetchMock).toHaveBeenCalledWith('https://uat.oneid.pagopa.it/idps');
      expect(fetchMock).toHaveBeenCalledWith(
        'https://assets.uat.oneid.pagopa.it/assets/idpFriendlyNameList.json'
      );
      expect(res).toStrictEqual({ idps: IDPS_MOCK, displayNames });
    });

    it('returns IDPs without display names when the display name list responds with an error', async () => {
      const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
      mockFetch({ displayNames: { ok: false, status: 404 } });

      const res = await OneIdentityApi.getIdps();

      expect(res).toStrictEqual({ idps: IDPS_MOCK, displayNames: undefined });
      expect(warnSpy).toHaveBeenCalledWith('Error fetching IDP display names');
    });

    it('returns IDPs without display names when the display name list fetch fails', async () => {
      const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
      mockFetch({ displayNames: new Error('network error') });

      const res = await OneIdentityApi.getIdps();

      expect(res).toStrictEqual({ idps: IDPS_MOCK, displayNames: undefined });
      expect(warnSpy).toHaveBeenCalledWith('Error fetching IDP display names');
    });

    it('returns IDPs without display names when the display name list is not valid JSON', async () => {
      const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
      mockFetch({
        displayNames: { ok: true, json: () => Promise.reject(new SyntaxError('Unexpected token')) },
      });

      const res = await OneIdentityApi.getIdps();

      expect(res).toStrictEqual({ idps: IDPS_MOCK, displayNames: undefined });
      expect(warnSpy).toHaveBeenCalledWith('Error fetching IDP display names');
    });

    it('throws when the IDPs response is not ok', async () => {
      mockFetch({ idps: { ok: false } });
      await expect(OneIdentityApi.getIdps()).rejects.toThrow('Error fetching IDPs');
    });

    it('throws when the IDPs fetch fails', async () => {
      mockFetch({ idps: new Error('network error') });
      await expect(OneIdentityApi.getIdps()).rejects.toThrow('network error');
    });
  });

  describe('authorize', () => {
    const mockResponse: OidcAuthorizeResponse = {
      location: 'https://idp.example.com/login?token=abc123',
    };

    it('calls the correct URL with entityId only', async () => {
      fetchMock.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve(mockResponse),
      } as Response);

      const res = await OneIdentityApi.authorize({ entityId: 'spid-idp-test' });

      expect(fetchMock).toHaveBeenCalledWith(
        'https://mock-api-base-url/oidc/authorize?idp=spid-idp-test'
      );
      expect(res).toStrictEqual(mockResponse);
    });

    it('appends aar param when provided', async () => {
      fetchMock.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve(mockResponse),
      } as Response);

      await OneIdentityApi.authorize({ entityId: 'spid-idp-test', aar: 'aar-token-123' });

      expect(fetchMock).toHaveBeenCalledWith(
        'https://mock-api-base-url/oidc/authorize?idp=spid-idp-test&aar=aar-token-123'
      );
    });

    it('appends retrievalId param when aar is not provided', async () => {
      fetchMock.mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve(mockResponse),
      } as Response);

      await OneIdentityApi.authorize({
        entityId: 'spid-idp-test',
        retrievalId: 'retrieval-id-456',
      });

      expect(fetchMock).toHaveBeenCalledWith(
        'https://mock-api-base-url/oidc/authorize?idp=spid-idp-test&retrievalId=retrieval-id-456'
      );
    });

    it('throws when response is not ok', async () => {
      fetchMock.mockResolvedValueOnce({
        ok: false,
      } as Response);

      await expect(OneIdentityApi.authorize({ entityId: 'spid-idp-test' })).rejects.toThrow(
        'Error during OIDC authorize'
      );
    });
  });
});
