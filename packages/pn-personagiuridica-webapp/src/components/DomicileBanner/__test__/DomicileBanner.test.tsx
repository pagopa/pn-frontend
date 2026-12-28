import { vi } from 'vitest';

import { appStorage } from '@pagopa-pn/pn-commons';

import { digitalAddressesSercq, digitalCourtesyAddresses } from '../../../__mocks__/Contacts.mock';
import { fireEvent, render } from '../../../__test__/test-utils';
import { ChannelType, ContactOperation, ContactSource } from '../../../models/contacts';
import * as routes from '../../../navigation/routes.const';
import DomicileBanner from '../DomicileBanner';

const sercqSendDefault = digitalAddressesSercq.find(
  (addr) => addr.senderId === 'default' && addr.channelType === ChannelType.SERCQ_SEND
);
const emailDefault = digitalCourtesyAddresses.find(
  (addr) => addr.senderId === 'default' && addr.channelType === ChannelType.EMAIL
);

describe('DomicileBanner component', () => {
  const onBannerResolved = vi.fn();

  afterEach(() => {
    appStorage.domicileBanner.enable();
    vi.clearAllMocks();
  });

  it('renders the component - no SERCQ SEND enabled', () => {
    const { container, getByTestId, getByText, queryByRole, testStore, router } = render(
      <DomicileBanner source={ContactSource.HOME_NOTIFICHE} onBannerResolved={onBannerResolved} />
    );
    const dialog = getByTestId('addDomicileBanner');
    expect(dialog).toBeInTheDocument();
    expect(onBannerResolved).toHaveBeenCalledWith(ChannelType.SERCQ_SEND);

    expect(container).toHaveTextContent('domicile-banner.no-sercq-send-title');
    expect(queryByRole('heading')).not.toBeInTheDocument();
    expect(container).toHaveTextContent('domicile-banner.no-sercq-send-description');
    const closeButton = getByTestId('CloseIcon');
    expect(closeButton).toBeInTheDocument();
    const button = getByText('domicile-banner.no-sercq-cta');
    fireEvent.click(button);
    expect(router.state.location.pathname).toBe(routes.DIGITAL_DOMICILE_ACTIVATION);
    expect(testStore.getState().contactsState.event).toStrictEqual({
      destination: ChannelType.SERCQ_SEND,
      source: ContactSource.HOME_NOTIFICHE,
      operation: ContactOperation.ADD,
    });
  });

  it('renders the component - no SERCQ SEND enabled - banner closed', () => {
    appStorage.domicileBanner.disable();
    const { container, getByTestId, getByText, queryByTestId, testStore, router } = render(
      <DomicileBanner source={ContactSource.HOME_NOTIFICHE} onBannerResolved={onBannerResolved} />
    );
    const dialog = getByTestId('addDomicileBanner');
    expect(dialog).toBeInTheDocument();
    expect(onBannerResolved).toHaveBeenCalledWith(ChannelType.EMAIL);

    expect(container).toHaveTextContent('domicile-banner.no-courtesy-no-sercq-send-title');
    expect(container).toHaveTextContent('domicile-banner.no-courtesy-no-sercq-send-description');
    const closeButton = queryByTestId('CloseIcon');
    expect(closeButton).not.toBeInTheDocument();
    const button = getByText('domicile-banner.no-courtesy-no-sercq-send-cta');
    fireEvent.click(button);
    expect(router.state.location.pathname).toBe(routes.RECAPITI);
    expect(testStore.getState().contactsState.event).toStrictEqual({
      destination: ChannelType.EMAIL,
      source: ContactSource.HOME_NOTIFICHE,
      operation: ContactOperation.SCROLL,
    });
  });

  it('renders the component - SERCQ SEND enabled, no courtesy address', () => {
    const { container, getByTestId, getByText, queryByTestId, testStore, router } = render(
      <DomicileBanner source={ContactSource.HOME_NOTIFICHE} onBannerResolved={onBannerResolved} />,
      {
        preloadedState: {
          contactsState: { digitalAddresses: [sercqSendDefault] },
          generalInfoState: { domicileBannerOpened: true },
        },
      }
    );
    const dialog = getByTestId('addDomicileBanner');
    expect(dialog).toBeInTheDocument();
    expect(onBannerResolved).toHaveBeenCalledWith(ChannelType.EMAIL);

    expect(container).toHaveTextContent('domicile-banner.no-courtesy-title');
    expect(container).toHaveTextContent('domicile-banner.no-courtesy-description');
    const closeButton = queryByTestId('CloseIcon');
    expect(closeButton).not.toBeInTheDocument();
    const button = getByText('domicile-banner.complete-addresses');
    fireEvent.click(button);
    expect(router.state.location.pathname).toBe(routes.RECAPITI);
    expect(testStore.getState().contactsState.event).toStrictEqual({
      destination: ChannelType.EMAIL,
      source: ContactSource.HOME_NOTIFICHE,
      operation: ContactOperation.SCROLL,
    });
  });

  it('renders the component - SERCQ SEND enabled, no courtesy address - recapiti page', () => {
    const { container, getByTestId, queryByText, queryByTestId } = render(
      <DomicileBanner source={ContactSource.RECAPITI} />,
      {
        preloadedState: {
          contactsState: { digitalAddresses: [sercqSendDefault] },
          generalInfoState: { domicileBannerOpened: true },
        },
      }
    );
    const dialog = getByTestId('addDomicileBanner');
    expect(dialog).toBeInTheDocument();
    expect(container).toHaveTextContent('domicile-banner.no-courtesy-title');
    expect(container).toHaveTextContent('domicile-banner.no-courtesy-description');
    const closeButton = queryByTestId('CloseIcon');
    expect(closeButton).not.toBeInTheDocument();
    const button = queryByText('domicile-banner.complete-addresses');
    expect(button).not.toBeInTheDocument();
  });

  it('renders the component - SERCQ SEND enabled, email added', () => {
    const { queryByTestId } = render(
      <DomicileBanner source={ContactSource.HOME_NOTIFICHE} onBannerResolved={onBannerResolved} />,
      {
        preloadedState: {
          contactsState: { digitalAddresses: [sercqSendDefault, emailDefault] },
          generalInfoState: { domicileBannerOpened: true },
        },
      }
    );
    const dialog = queryByTestId('addDomicileBanner');
    expect(dialog).not.toBeInTheDocument();
    expect(onBannerResolved).toHaveBeenCalledWith('');
  });

  it('clicks on the close button', () => {
    const { getByTestId, queryByTestId } = render(
      <DomicileBanner source={ContactSource.HOME_NOTIFICHE} onBannerResolved={onBannerResolved} />
    );

    expect(onBannerResolved).toHaveBeenCalledWith(ChannelType.SERCQ_SEND);

    const closeButton = getByTestId('CloseIcon');
    fireEvent.click(closeButton);
    const dialog = queryByTestId('addDomicileBanner');
    expect(dialog).toBeNull();
    expect(onBannerResolved).toHaveBeenCalledWith('');
  });
});
