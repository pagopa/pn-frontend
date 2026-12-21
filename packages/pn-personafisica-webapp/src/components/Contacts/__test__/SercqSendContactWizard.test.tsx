import MockAdapter from 'axios-mock-adapter';
import { vi } from 'vitest';

import { SERCQ_SEND_VALUE } from '@pagopa-pn/pn-commons';

import {
  acceptTosSercqSendBodyMock,
  sercqSendTosConsentMock,
} from '../../../__mocks__/Consents.mock';
import { digitalAddresses } from '../../../__mocks__/Contacts.mock';
import { fireEvent, render, waitFor } from '../../../__test__/test-utils';
import { apiClient } from '../../../api/apiClients';
import { AddressType, ChannelType, IOAllowedValues } from '../../../models/contacts';
import SercqSendContactWizard from '../SercqSendContactWizard';

const labelPrefix = 'legal-contacts.sercq-send-wizard.step_4';

describe('SercqSendContactWizard', () => {
  let mock: MockAdapter;
  let goToStep = vi.fn();

  beforeAll(() => {
    mock = new MockAdapter(apiClient);
  });

  beforeEach(() => {
    mock.reset();
    vi.restoreAllMocks();
    goToStep.mockClear();
  });

  afterAll(() => {
    mock.restore();
  });

  it('render component', async () => {
    const initialAddresses = digitalAddresses.filter(
      (addr) => addr.addressType === AddressType.COURTESY
    );
    const { container, getByRole, getByTestId, getByText, getAllByRole } = render(
      <SercqSendContactWizard goToStep={goToStep} showIOStep />,
      {
        preloadedState: {
          contactsState: {
            digitalAddresses: initialAddresses,
          },
        },
      }
    );

    expect(getByRole('heading', { level: 2, name: `${labelPrefix}.title` })).toBeInTheDocument();
    expect(getByText(`${labelPrefix}.content`)).toBeInTheDocument();
    expect(getByText(`${labelPrefix}.digital-domicile`)).toBeInTheDocument();
    expect(getByText(`${labelPrefix}.send`)).toBeInTheDocument();
    expect(getByText(`${labelPrefix}.courtesy-content`)).toBeInTheDocument();

    expect(getByText(`${labelPrefix}.contacts-list.email.title`)).toBeInTheDocument();
    expect(getByText(initialAddresses[0].value));

    expect(getByText(`${labelPrefix}.contacts-list.io.title`)).toBeInTheDocument();
    const ioLink = getByTestId('backToContactStep');
    expect(ioLink).toHaveTextContent(`${labelPrefix}.contacts-list.io.textDisabled`);

    expect(getByText(`${labelPrefix}.contacts-list.sms.title`)).toBeInTheDocument();
    expect(getByText(initialAddresses[1].value));

    const icons = container.querySelectorAll(
      'svg[data-testid="CheckCircleRoundedIcon"], svg[data-testid="ErrorRoundedIcon"]'
    );
    expect(icons.length).toBe(3);
    const emailIcon = icons[0];
    const ioIcon = icons[1];
    const smsIcon = icons[2];

    expect(emailIcon).toHaveAttribute('data-testid', 'CheckCircleRoundedIcon');
    expect(ioIcon).toHaveAttribute('data-testid', 'ErrorRoundedIcon');
    expect(smsIcon).toHaveAttribute('data-testid', 'CheckCircleRoundedIcon');

    const verifiedIcons = getAllByRole('img', {
      name: 'digital-contact.verified-aria-label',
    });

    expect(verifiedIcons).toEqual([emailIcon, smsIcon]);
    expect(emailIcon).not.toHaveAttribute('aria-hidden', 'true');
    expect(smsIcon).not.toHaveAttribute('aria-hidden', 'true');

    expect(ioIcon).toHaveAttribute('aria-hidden', 'true');

    expect(getByText(`${labelPrefix}.disclaimer-enable`)).toBeInTheDocument();

    const activateButton = getByTestId('activateButton');
    expect(activateButton).toBeInTheDocument();
    expect(activateButton).toHaveTextContent(`${labelPrefix}.enable`);
  });

  it('should not show IO when user does not have app IO installed', async () => {
    const initialAddresses = [
      {
        addressType: AddressType.COURTESY,
        senderId: 'default',
        channelType: ChannelType.EMAIL,
        value: 'nome.utente@mail.it',
      },
    ];

    // render component
    const { container, getByTestId, getByText, queryByText } = render(
      <SercqSendContactWizard goToStep={goToStep} />,
      {
        preloadedState: {
          contactsState: {
            digitalAddresses: initialAddresses,
          },
        },
      }
    );

    expect(getByText(`${labelPrefix}.contacts-list.email.title`)).toBeInTheDocument();
    expect(getByText(initialAddresses[0].value));

    expect(queryByText(`${labelPrefix}.contacts-list.io.title`)).not.toBeInTheDocument();
    expect(queryByText(`${labelPrefix}.contacts-list.io.textDisabled`)).not.toBeInTheDocument();
    expect(queryByText(`${labelPrefix}.contacts-list.io.textEnabled`)).not.toBeInTheDocument();

    expect(getByText(`${labelPrefix}.contacts-list.sms.title`)).toBeInTheDocument();
    const smsLink = getByTestId('backToContactStep');
    expect(smsLink).toHaveTextContent(`${labelPrefix}.contacts-list.sms.textDisabled`);

    const icons = container.querySelectorAll(
      'svg[data-testid="CheckCircleRoundedIcon"], svg[data-testid="ErrorRoundedIcon"]'
    );
    expect(icons.length).toBe(2);
    const emailIcon = icons[0];
    const smsIcon = icons[1];

    expect(emailIcon).toHaveAttribute('data-testid', 'CheckCircleRoundedIcon');
    expect(smsIcon).toHaveAttribute('data-testid', 'ErrorRoundedIcon');

    fireEvent.click(smsLink);

    expect(goToStep).toHaveBeenCalledTimes(1);
    expect(goToStep).toHaveBeenCalledWith(1);
  });

  it('should show links to relative steps - IO disabled and no email', async () => {
    const initialAddresses = [
      {
        addressType: AddressType.COURTESY,
        senderId: 'default',
        channelType: ChannelType.SMS,
        value: '+393333333333',
      },
      {
        addressType: AddressType.COURTESY,
        senderId: 'default',
        channelType: ChannelType.IOMSG,
        value: IOAllowedValues.DISABLED,
      },
    ];

    // render component
    const { container, getByText } = render(
      <SercqSendContactWizard goToStep={goToStep} showIOStep />,
      {
        preloadedState: {
          contactsState: {
            digitalAddresses: initialAddresses,
          },
        },
      }
    );

    expect(getByText(`${labelPrefix}.contacts-list.email.title`)).toBeInTheDocument();
    const emailLink = getByText(`${labelPrefix}.contacts-list.email.textDisabled`, {
      selector: 'a',
    });

    expect(getByText(`${labelPrefix}.contacts-list.io.title`)).toBeInTheDocument();
    const ioLink = getByText(`${labelPrefix}.contacts-list.io.textDisabled`, {
      selector: 'a',
    });

    expect(getByText(`${labelPrefix}.contacts-list.sms.title`)).toBeInTheDocument();
    expect(getByText(initialAddresses[0].value));

    const icons = container.querySelectorAll(
      'svg[data-testid="CheckCircleRoundedIcon"], svg[data-testid="ErrorRoundedIcon"]'
    );
    expect(icons.length).toBe(3);
    const emailIcon = icons[0];
    const ioIcon = icons[1];
    const smsIcon = icons[2];

    expect(emailIcon).toHaveAttribute('data-testid', 'ErrorRoundedIcon');
    expect(ioIcon).toHaveAttribute('data-testid', 'ErrorRoundedIcon');
    expect(smsIcon).toHaveAttribute('data-testid', 'CheckCircleRoundedIcon');

    expect(emailIcon).toHaveAttribute('aria-hidden', 'true');

    fireEvent.click(emailLink);
    fireEvent.click(ioLink);

    expect(goToStep).toHaveBeenCalledTimes(2);
    expect(goToStep.mock.calls).toEqual([[2], [1]]);
  });

  it('should show links to relative steps - no sms', async () => {
    const initialAddresses = [
      {
        addressType: AddressType.COURTESY,
        senderId: 'default',
        channelType: ChannelType.EMAIL,
        value: 'nome.utente@mail.it',
      },
      {
        addressType: AddressType.COURTESY,
        senderId: 'default',
        channelType: ChannelType.IOMSG,
        value: IOAllowedValues.ENABLED,
      },
    ];

    // render component
    const { container, getByText, getAllByRole } = render(
      <SercqSendContactWizard goToStep={goToStep} />,
      {
        preloadedState: {
          contactsState: {
            digitalAddresses: initialAddresses,
          },
        },
      }
    );

    expect(getByText(`${labelPrefix}.contacts-list.email.title`)).toBeInTheDocument();
    expect(getByText(initialAddresses[0].value));

    expect(getByText(`${labelPrefix}.contacts-list.sms.title`)).toBeInTheDocument();
    const smsLink = getByText(`${labelPrefix}.contacts-list.sms.textDisabled`, {
      selector: 'a',
    });

    const icons = container.querySelectorAll(
      'svg[data-testid="CheckCircleRoundedIcon"], svg[data-testid="ErrorRoundedIcon"]'
    );
    expect(icons.length).toBe(3);
    const emailIcon = icons[0];
    const ioIcon = icons[1];
    const smsIcon = icons[2];

    expect(emailIcon).toHaveAttribute('data-testid', 'CheckCircleRoundedIcon');
    expect(ioIcon).toHaveAttribute('data-testid', 'CheckCircleRoundedIcon');
    expect(smsIcon).toHaveAttribute('data-testid', 'ErrorRoundedIcon');

    expect(smsIcon).toHaveAttribute('aria-hidden', 'true');

    expect(getByText(`${labelPrefix}.contacts-list.io.textEnabled`)).toBeInTheDocument();

    expect(ioIcon).toHaveAttribute('aria-hidden', 'true');
    expect(ioIcon).not.toHaveAttribute('role', 'img');
    expect(ioIcon.querySelector('title')).toBeNull();

    expect(
      getAllByRole('img', {
        name: 'digital-contact.verified-aria-label',
      })
    ).toEqual([emailIcon]);

    fireEvent.click(smsLink);

    expect(goToStep).toHaveBeenCalledTimes(1);
    expect(goToStep).toHaveBeenCalledWith(1);
  });

  it('should activate sercq send', async () => {
    const initialAddresses = [
      {
        addressType: AddressType.COURTESY,
        senderId: 'default',
        channelType: ChannelType.EMAIL,
        value: 'nome.utente@mail.it',
      },
      {
        addressType: AddressType.COURTESY,
        senderId: 'default',
        channelType: ChannelType.IOMSG,
        value: IOAllowedValues.ENABLED,
      },
    ];

    mock
      .onPost('/bff/v1/addresses/LEGAL/default/SERCQ_SEND', {
        value: SERCQ_SEND_VALUE,
      })
      .reply(204);
    mock.onGet(/\/bff\/v2\/tos-privacy.*/).reply(200, sercqSendTosConsentMock(false));
    mock.onPut('/bff/v2/tos-privacy', acceptTosSercqSendBodyMock).reply(200);

    // render component
    const { container, getByTestId, getByText } = render(
      <SercqSendContactWizard goToStep={goToStep} showIOStep />,
      {
        preloadedState: {
          contactsState: {
            digitalAddresses: initialAddresses,
          },
        },
      }
    );

    expect(getByText(`${labelPrefix}.contacts-list.io.title`)).toBeInTheDocument();
    expect(getByText(`${labelPrefix}.contacts-list.io.textEnabled`)).toBeInTheDocument();

    const icons = container.querySelectorAll(
      'svg[data-testid="CheckCircleRoundedIcon"], svg[data-testid="ErrorRoundedIcon"]'
    );
    expect(icons.length).toBe(3);
    const emailIcon = icons[0];
    const ioIcon = icons[1];
    const smsIcon = icons[2];

    expect(emailIcon).toHaveAttribute('data-testid', 'CheckCircleRoundedIcon');
    expect(ioIcon).toHaveAttribute('data-testid', 'CheckCircleRoundedIcon');
    expect(smsIcon).toHaveAttribute('data-testid', 'ErrorRoundedIcon');

    const activateButton = getByTestId('activateButton');

    fireEvent.click(activateButton);

    await waitFor(() => {
      expect(mock.history.get).toHaveLength(1);
      expect(mock.history.put).toHaveLength(1);
      expect(mock.history.post).toHaveLength(1);
      expect(JSON.parse(mock.history.post[0].data)).toStrictEqual({
        value: SERCQ_SEND_VALUE,
      });
    });

    expect(goToStep).toHaveBeenCalledTimes(1);
    expect(goToStep).toHaveBeenCalledWith(4);
  });
});
