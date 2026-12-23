import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import FileDownloadRoundedIcon from '@mui/icons-material/FileDownloadRounded';
import { Box, DialogTitle, Stack, Typography } from '@mui/material';
import {
  EventAction,
  PnDialog,
  PnDialogActions,
  PnDialogContent,
  appStateActions,
  useIsMobile,
} from '@pagopa-pn/pn-commons';
import { MIButton } from '@pagopa/mui-italia';

import { OnboardingAvailableFlows } from '../../../models/Onboarding';
import { PFEventsType } from '../../../models/PFEventsType';
import {
  AddressType,
  ChannelType,
  DigitalAddress,
  IOAllowedValues,
  IOContactStatus,
} from '../../../models/contacts';
import { enableIOAddress, getDigitalAddresses } from '../../../redux/contact/actions';
import { useAppDispatch } from '../../../redux/hooks';
import { getConfiguration } from '../../../services/configuration.service';
import PFEventStrategyFactory from '../../../utility/MixpanelUtils/PFEventStrategyFactory';
import { openAppIoDownloadPage } from '../../../utility/appio.utility';
import OnboardingImage from './OnboardingImage';

type Props = {
  value?: IOAllowedValues;
  selectedOnboardingFlow: OnboardingAvailableFlows;
  onChange: (value?: IOAllowedValues) => void;
  onContinue: () => void;
};

const getIoStatusEvent = (status: IOContactStatus) => {
  switch (status) {
    case IOContactStatus.ENABLED:
      return PFEventsType.SEND_ONBOARDING_IO_VERIFICATION;
    case IOContactStatus.DISABLED:
      return PFEventsType.SEND_ONBOARDING_IO_ACTIVATION;
    default:
      return PFEventsType.SEND_ONBOARDING_IO_DOWNLOAD;
  }
};

const IoStep: React.FC<Props> = ({ value, selectedOnboardingFlow, onChange, onContinue }) => {
  const { t } = useTranslation(['recapiti', 'common']);
  const isMobile = useIsMobile();
  const dispatch = useAppDispatch();
  const { APP_IO_SITE, APP_IO_DOWNLOAD } = getConfiguration();
  const [openDialog, setOpenDialog] = useState(false);

  const getStatus = (): IOContactStatus => {
    if (value === IOAllowedValues.ENABLED) {
      return IOContactStatus.ENABLED;
    }
    if (value === IOAllowedValues.DISABLED) {
      return IOContactStatus.DISABLED;
    }

    return IOContactStatus.UNAVAILABLE;
  };

  const status = getStatus();

  const getLabelPrefixByStatus = () => {
    switch (status) {
      case IOContactStatus.ENABLED:
        return 'onboarding.digital-domicile.io.enabled';
      case IOContactStatus.DISABLED:
        return 'onboarding.digital-domicile.io.disabled';
      case IOContactStatus.UNAVAILABLE:
      default:
        return 'onboarding.digital-domicile.io.not-installed';
    }
  };

  const labelPrefixByStatus = getLabelPrefixByStatus();

  const getIoValue = (addresses: Array<DigitalAddress>): IOAllowedValues | undefined => {
    const ioAddress = addresses.find(
      (address) =>
        address.senderId === 'default' &&
        address.addressType === AddressType.COURTESY &&
        address.channelType === ChannelType.IOMSG
    );
    return ioAddress?.value as IOAllowedValues | undefined;
  };

  const handleRefreshState = async () => {
    PFEventStrategyFactory.triggerEvent(PFEventsType.SEND_ONBOARDING_IO_DOWNLOAD_VERIFICATION, {
      onboarding_selected_flow: selectedOnboardingFlow,
    });

    try {
      const addresses = await dispatch(getDigitalAddresses()).unwrap();
      onChange(getIoValue(addresses));
    } catch {
      // no-op
    }
  };

  const handleEnable = async () => {
    try {
      PFEventStrategyFactory.triggerEvent(PFEventsType.SEND_ONBOARDING_IO_ACTIVATION_SELECTED, {
        onboarding_selected_flow: selectedOnboardingFlow,
      });

      await dispatch(enableIOAddress()).unwrap();

      dispatch(
        appStateActions.addSuccess({
          title: '',
          message: t('courtesy-contacts.io-added-successfully', { ns: 'recapiti' }),
        })
      );

      PFEventStrategyFactory.triggerEvent(PFEventsType.SEND_ONBOARDING_IO_ACTIVATED, {
        onboarding_selected_flow: selectedOnboardingFlow,
      });

      onChange(IOAllowedValues.ENABLED);
      onContinue();
    } catch {
      // no-op
    }
  };

  const handlePrimaryAction = () => {
    switch (status) {
      case IOContactStatus.DISABLED:
        void handleEnable();
        break;
      case IOContactStatus.UNAVAILABLE:
      default:
        PFEventStrategyFactory.triggerEvent(PFEventsType.SEND_ONBOARDING_IO_DOWNLOAD_SELECTED, {
          onboarding_selected_flow: selectedOnboardingFlow,
        });
        if (isMobile) {
          openAppIoDownloadPage({
            appIoSite: APP_IO_SITE,
            appIoDownload: APP_IO_DOWNLOAD,
          });
        } else {
          setOpenDialog(true);
        }
        break;
    }
  };

  const title =
    status === IOContactStatus.ENABLED
      ? t('onboarding.digital-domicile.io.enabled.title')
      : t('onboarding.digital-domicile.io.title');

  useEffect(() => {
    PFEventStrategyFactory.triggerEvent(getIoStatusEvent(status), {
      event_type: EventAction.SCREEN_VIEW,
      onboarding_selected_flow: selectedOnboardingFlow,
    });
  }, [status]);

  return (
    <>
      <Stack data-testid="io-step">
        <Box sx={{ p: 2, bgcolor: 'background.paper' }}>
          <Typography component="h2" fontSize="18px" fontWeight={700} mb={1}>
            {title}
          </Typography>

          <Typography variant="body2" color="text.secondary" mb={2}>
            {t('onboarding.digital-domicile.io.description')}
          </Typography>
          {status !== IOContactStatus.ENABLED && (
            <Stack
              direction={isMobile ? 'column' : 'row'}
              spacing={2}
              justifyContent={isMobile ? undefined : 'space-between'}
            >
              <MIButton
                fullWidth={isMobile}
                variant="contained"
                onClick={handlePrimaryAction}
                data-testid="io-primary-button"
                startIcon={
                  status === IOContactStatus.UNAVAILABLE ? <FileDownloadRoundedIcon /> : undefined
                }
              >
                {t(`${labelPrefixByStatus}.primary-cta`)}
              </MIButton>

              {status === IOContactStatus.UNAVAILABLE && (
                <MIButton
                  variant="text"
                  onClick={() => void handleRefreshState()}
                  data-testid="io-refresh-link"
                  sx={{
                    alignSelf: isMobile ? 'flex-start' : undefined,
                  }}
                >
                  {t(`${labelPrefixByStatus}.refresh-cta`)}
                </MIButton>
              )}
            </Stack>
          )}
        </Box>
        <OnboardingImage
          src="/imgs/onboarding-appio.webp"
          decorative
          height={isMobile ? '160px' : '276px'}
        />
      </Stack>
      <PnDialog
        open={openDialog}
        onClose={() => setOpenDialog(false)}
        scroll="body"
        showCloseButton
        closeButtonLabel={t('button.close', { ns: 'common' })}
        onCloseButtonClick={() => setOpenDialog(false)}
        aria-labelledby="downloadIO-dialog-title"
        aria-describedby="downloadIO-dialog-description"
        data-testid="downloadIODialog"
        sx={{
          '& .MuiDialog-container': {
            alignItems: 'flex-start',
          },
          '& .MuiDialog-paper': {
            maxHeight: 'none',
            overflowY: 'visible',
            my: { xs: 2, sm: 4 },
          },
        }}
      >
        <DialogTitle id="downloadIO-dialog-title">
          {t('io-contact.download-modal.title', { ns: 'recapiti' })}
        </DialogTitle>

        <PnDialogContent
          id="downloadIO-dialog-description"
          sx={{ overflowY: 'visible', maxHeight: 'none' }}
        >
          <Stack justifyContent={'center'}>
            <Typography>{t('io-contact.download-modal.subtitle', { ns: 'recapiti' })}</Typography>
            <Stack justifyContent={'center'} alignItems={'center'}>
              <OnboardingImage
                src="/imgs/qrCodeDownloadIo.webp"
                alt={t('io-contact.download-modal.qr-code-alt', { ns: 'recapiti' })}
                width={'200px'}
                sx={{ my: 3, maxWidth: '100%' }}
              />
            </Stack>
            <Typography>
              {t('io-contact.download-modal.instructions', { ns: 'recapiti' })}
            </Typography>
          </Stack>
        </PnDialogContent>
        <PnDialogActions sx={{ justifyContent: 'center' }}>
          <MIButton
            id="dialog-confirm-button"
            variant="contained"
            data-testid="confirmButton"
            onClick={() => setOpenDialog(false)}
          >
            {t('io-contact.download-modal.cta', { ns: 'recapiti' })}
          </MIButton>
        </PnDialogActions>
      </PnDialog>
    </>
  );
};

export default IoStep;
