import { vi } from 'vitest';

import { AppRouteParams } from '@pagopa-pn/pn-commons';
import {
  createMatchMedia,
  fireEvent,
  getById,
  queryById,
  waitFor,
} from '@pagopa-pn/pn-commons/src/test-utils';

import { IDPS_MOCK } from '../../../__mocks__/IDPS.mock';
import { render } from '../../../__test__/test-utils';
import { OneIdentityApi } from '../../../api/OneIdentity/OneIdentity.api';
import { OneIdentityErrorCode } from '../../../models/OneIdentity';
import { ROUTE_LOGIN_ERROR } from '../../../navigation/routes.const';
import { storageRapidAccessOps } from '../../../utility/storage';
import OneIdentityLogin from '../OneIdentityLogin';

const mockAssign = vi.fn();
let isSmartAppBannerEnabled = true;

// mock imports
vi.mock('../../../services/configuration.service', async () => {
  return {
    ...(await vi.importActual<any>('../../../services/configuration.service')),
    getConfiguration: () => ({
      IS_SMART_APP_BANNER_ENABLED: isSmartAppBannerEnabled,
    }),
  };
});

vi.mock('../../../api/OneIdentity/OneIdentity.api', () => ({
  OneIdentityApi: {
    getIdps: vi.fn().mockResolvedValue({ idps: [] }),
    authorize: vi.fn(),
  },
}));

describe('OneIdentityLogin component', () => {
  beforeAll(() => {
    vi.stubGlobal('location', { assign: mockAssign });
  });

  afterEach(() => {
    storageRapidAccessOps.delete();
    vi.clearAllMocks();
  });

  afterAll(() => {
    vi.unstubAllGlobals();
  });

  it('renders page', async () => {
    const { container } = render(<OneIdentityLogin />, {
      route: `/?${AppRouteParams.AAR}=fake-aar-token`,
    });
    await waitFor(() => expect(OneIdentityApi.getIdps).toHaveBeenCalledTimes(1));
    expect(container).toHaveTextContent(/loginPage.title/i);
    expect(container).toHaveTextContent(/loginPage.description/i);
    const spidButton = getById(container, 'spidButton');
    expect(spidButton).toBeInTheDocument();
    const cieButton = getById(container, 'cieButton');
    expect(cieButton).toBeInTheDocument();
    const spidSelect = queryById(container, 'spidSelect');
    expect(spidSelect).not.toBeInTheDocument();
  });

  it('renders page - with smart banner enabled', async () => {
    // enable mobile view
    globalThis.matchMedia = createMatchMedia(800);
    const { container } = render(<OneIdentityLogin />);
    await waitFor(() => expect(OneIdentityApi.getIdps).toHaveBeenCalledTimes(1));
    const ioSmartAppBanner = getById(container, 'ioSmartAppBanner');
    expect(ioSmartAppBanner).toBeInTheDocument();
  });

  it('renders page - whitout smart banner enabled', async () => {
    isSmartAppBannerEnabled = false;
    const { container } = render(<OneIdentityLogin />);
    await waitFor(() => expect(OneIdentityApi.getIdps).toHaveBeenCalledTimes(1));
    const ioSmartAppBanner = queryById(container, 'ioSmartAppBanner');
    expect(ioSmartAppBanner).not.toBeInTheDocument();
    // disable mobile view
    globalThis.matchMedia = createMatchMedia(1202);
  });

  it('select spid login', async () => {
    const { container } = render(<OneIdentityLogin />);
    const spidButton = getById(container, 'spidButton');
    fireEvent.click(spidButton);
    const spidSelect = await waitFor(() => document.querySelector('#spidSelect'));
    expect(spidSelect).toBeInTheDocument();
  });

  describe('authorize', () => {
    beforeEach(() => {
      vi.mocked(OneIdentityApi.authorize).mockResolvedValue({
        location: 'https://idp.example.com/login',
      });
    });

    it('redirects to location on successful authorize', async () => {
      const { container } = render(<OneIdentityLogin />);
      fireEvent.click(getById(container, 'cieButton'));
      await waitFor(() => expect(mockAssign).toHaveBeenCalledWith('https://idp.example.com/login'));
    });

    it('navigates to error page when authorize fails', async () => {
      vi.mocked(OneIdentityApi.authorize).mockRejectedValue(new Error('Auth failed'));
      const { container, router } = render(<OneIdentityLogin />);
      fireEvent.click(getById(container, 'cieButton'));
      await waitFor(() => expect(router.state.location.pathname).toBe(ROUTE_LOGIN_ERROR));
      expect(router.state.location.search).toBe(`?error=${OneIdentityErrorCode.AUTHORIZE_ERROR}`);
    });

    it('passes aar to authorize when AAR param is in the URL', async () => {
      const { container } = render(<OneIdentityLogin />, {
        route: `/?${AppRouteParams.AAR}=fake-aar`,
      });
      fireEvent.click(getById(container, 'cieButton'));
      await waitFor(() =>
        expect(OneIdentityApi.authorize).toHaveBeenCalledWith(
          expect.objectContaining({ aar: 'fake-aar', retrievalId: undefined })
        )
      );
    });

    it('passes retrievalId to authorize when RETRIEVAL_ID param is in the URL', async () => {
      const { container } = render(<OneIdentityLogin />, {
        route: `/?${AppRouteParams.RETRIEVAL_ID}=fake-retrieval-id`,
      });
      fireEvent.click(getById(container, 'cieButton'));
      await waitFor(() =>
        expect(OneIdentityApi.authorize).toHaveBeenCalledWith(
          expect.objectContaining({ retrievalId: 'fake-retrieval-id', aar: undefined })
        )
      );
    });

    it('passes no rapidAccess params to authorize when no query param is present', async () => {
      const { container } = render(<OneIdentityLogin />);
      fireEvent.click(getById(container, 'cieButton'));
      await waitFor(() =>
        expect(OneIdentityApi.authorize).toHaveBeenCalledWith(
          expect.objectContaining({ aar: undefined, retrievalId: undefined })
        )
      );
    });
  });

  describe('IDPS fetch', () => {
    beforeEach(() => {
      vi.mocked(OneIdentityApi.getIdps).mockResolvedValue({ idps: IDPS_MOCK });
    });

    it('calls getIdps on mount', async () => {
      render(<OneIdentityLogin />);
      await waitFor(() => expect(OneIdentityApi.getIdps).toHaveBeenCalledTimes(1));
    });

    it('shows skeletons in dialog while IDPS fetch is pending', async () => {
      vi.mocked(OneIdentityApi.getIdps).mockImplementation(() => new Promise(() => {}));
      const { container } = render(<OneIdentityLogin />);
      fireEvent.click(getById(container, 'spidButton'));
      await waitFor(() => expect(queryById(document.body, 'spidSelect')).toBeInTheDocument());
      // expect 6 skeletons
      for (let i = 0; i < 6; i++) {
        expect(
          document.body.querySelector(`[data-testid="spid-select-skeleton-${i}"]`)
        ).toBeInTheDocument();
      }
    });

    it('shows IDPs in dialog after successful fetch', async () => {
      const { container } = render(<OneIdentityLogin />);
      await waitFor(() => expect(OneIdentityApi.getIdps).toHaveBeenCalled());
      fireEvent.click(getById(container, 'spidButton'));
      await waitFor(() => expect(queryById(document.body, 'spidSelect')).toBeInTheDocument());
      IDPS_MOCK.forEach((idp) => {
        expect(document.getElementById(`spid-select-${idp.entityID}`)).toBeInTheDocument();
        expect(
          document.querySelector(`[data-testid="spid-select-${idp.entityID}-logo"]`)
        ).toBeInTheDocument();
      });
    });

    it('shows IDP display names in dialog when available', async () => {
      const idp = IDPS_MOCK[0];
      vi.mocked(OneIdentityApi.getIdps).mockResolvedValue({
        idps: IDPS_MOCK,
        displayNames: { [idp.entityID]: 'Fake IDP Name' },
      });
      const { container } = render(<OneIdentityLogin />);
      await waitFor(() => expect(OneIdentityApi.getIdps).toHaveBeenCalled());
      fireEvent.click(getById(container, 'spidButton'));
      await waitFor(() => expect(queryById(document.body, 'spidSelect')).toBeInTheDocument());
      expect(document.getElementById(`spid-select-${idp.entityID}`)).toHaveAccessibleName(
        'Fake IDP Name'
      );
    });

    it('shows error state on dialog after failed fetch', async () => {
      vi.mocked(OneIdentityApi.getIdps).mockRejectedValue(new Error('Network error'));
      const { container } = render(<OneIdentityLogin />);
      await waitFor(() => expect(OneIdentityApi.getIdps).toHaveBeenCalled());
      fireEvent.click(getById(container, 'spidButton'));
      await waitFor(() => expect(queryById(document.body, 'spidSelect')).toBeInTheDocument());
      expect(document.body.querySelector('[data-testid="spid-loader"]')).not.toBeInTheDocument();
      IDPS_MOCK.forEach((idp) => {
        expect(document.getElementById(`spid-select-${idp.entityID}`)).not.toBeInTheDocument();
      });
      expect(
        document.body.querySelector('[data-testid="spid-select-error-state"]')
      ).toBeInTheDocument();

      const closeButton = document.body.querySelector(
        '[data-testid="spid-select-error-state-close-button"]'
      );
      expect(closeButton).toBeInTheDocument();
      fireEvent.click(closeButton!);
      await waitFor(() => expect(queryById(document.body, 'spidSelect')).not.toBeInTheDocument());
    });
  });
});
