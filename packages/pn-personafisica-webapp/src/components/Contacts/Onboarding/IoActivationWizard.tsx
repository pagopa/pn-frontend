import { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

import { Typography } from '@mui/material';
import { EventAction, PnWizard, PnWizardStep } from '@pagopa-pn/pn-commons';
import { IllusMICompleted } from '@pagopa/mui-italia';

import { OnboardingAvailableFlows, OnboardingScreen } from '../../../models/Onboarding';
import { PFEventsType } from '../../../models/PFEventsType';
import { IOAllowedValues } from '../../../models/contacts';
import { NOTIFICHE, ONBOARDING } from '../../../navigation/routes.const';
import { contactsSelectors } from '../../../redux/contact/reducers';
import { useAppSelector } from '../../../redux/hooks';
import PFEventStrategyFactory from '../../../utility/MixpanelUtils/PFEventStrategyFactory';
import IoStep from './IoStep';

const IoActivationWizard: React.FC = () => {
  const { t } = useTranslation(['recapiti', 'common']);
  const navigate = useNavigate();

  const { defaultAPPIOAddress } = useAppSelector(contactsSelectors.selectAddresses);

  const [activeStep, setActiveStep] = useState(0);
  const [ioValue, setIoValue] = useState<IOAllowedValues | undefined>(
    defaultAPPIOAddress?.value as IOAllowedValues | undefined
  );

  const goToNotifications = () => {
    navigate(NOTIFICHE);
  };

  const exit = () => {
    trackIo(PFEventsType.SEND_ONBOARDING_EXIT_SELECTED, {
      screen: OnboardingScreen.IO,
    });
    navigate(ONBOARDING);
  };

  const goToFeedback = () => {
    setActiveStep(1);
  };

  // START Mixpanel
  const trackIo = useCallback(
    (event: PFEventsType, extra?: Record<string, unknown>) =>
      PFEventStrategyFactory.triggerEvent(event, {
        onboarding_selected_flow: OnboardingAvailableFlows.IO,
        ...extra,
      }),
    []
  );

  useEffect(() => {
    if (activeStep !== 1) {
      return;
    }

    trackIo(PFEventsType.SEND_ONBOARDING_UX_SUCCESS, {
      event_type: EventAction.SCREEN_VIEW,
    });
  }, [activeStep, trackIo]);
  // END Mixpanel

  return (
    <PnWizard
      title={
        <Typography component="h1" fontSize="24px" fontWeight={700}>
          {t('onboarding.io-activation.title')}
        </Typography>
      }
      activeStep={activeStep}
      setActiveStep={setActiveStep}
      slots={{
        feedbackIcon: IllusMICompleted,
      }}
      slotsProps={{
        exitButton: {
          onClick: exit,
          sx: {
            color: 'text.primary',
            '&:hover': {
              color: 'text.primary',
            },
          },
        },
        actions: {
          sx: { display: 'none' },
        },
        feedback: {
          title: t('onboarding.io-activation.feedback.title'),
          titleComponent: 'h1',
          content: t('onboarding.io-activation.feedback.content'),
          buttonText: t('button.understand', { ns: 'common' }),
          onClick: goToNotifications,
        },
        stepContainer: {
          sx: {
            p: 0,
            borderRadius: 2,
            overflow: 'hidden',
          },
        },
      }}
    >
      <PnWizardStep>
        <IoStep
          value={ioValue}
          onChange={setIoValue}
          onContinue={goToFeedback}
          selectedOnboardingFlow={OnboardingAvailableFlows.IO}
        />
      </PnWizardStep>
    </PnWizard>
  );
};

export default IoActivationWizard;
