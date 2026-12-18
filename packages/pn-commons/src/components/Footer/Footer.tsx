import { useEffect, useMemo, useState } from 'react';

import { Box } from '@mui/material';
import { visuallyHidden } from '@mui/utils';
import { LangCode, LangLabels, Footer as MuiFooter } from '@pagopa/mui-italia';

import {
  LANGUAGES,
  companyLegalInfo,
  pagoPALink,
  postLoginLinks,
  preLoginLinks,
} from '../../utility/costants';
import { getLocalizedOrDefaultLabel } from '../../utility/localization.utility';
import { getLangCode } from '../../utility/multilanguage.utility';

type Props = {
  currentLanguage: string;
  accessibilityLink: string;
  onLanguageChanged?: (langCode: string) => void;
  loggedUser?: boolean;
  /** Enables the Terms of Service Link */
  hasTermsOfService?: boolean;
  /** Url to privacy policy page */
  privacyPolicyHref?: string;
  /** Url to terms of service page */
  termsOfServiceHref?: string;
  /** Url to sercq service statement */
  sercqServiceStatementLink: string;
};

const Footer: React.FC<Props> = ({
  currentLanguage,
  accessibilityLink,
  onLanguageChanged = () => {},
  loggedUser = false,
  hasTermsOfService,
  privacyPolicyHref,
  termsOfServiceHref,
  sercqServiceStatementLink,
}) => {
  const localizedPagoPALink = pagoPALink();
  const currentLangCode = useMemo(() => getLangCode(currentLanguage), [currentLanguage]);
  // language chosen by the user, announced to screen readers when the page is in that language
  const [requestedLangCode, setRequestedLangCode] = useState<LangCode>();
  const [languageChangedMessage, setLanguageChangedMessage] = useState('');

  const changeLanguageHandler = (langCode: LangCode) => {
    if (langCode !== currentLangCode) {
      setRequestedLangCode(langCode);
    }
    onLanguageChanged(langCode);
  };

  const languagesFlat = (Object.keys(LANGUAGES) as Array<LangCode>).reduce<LangLabels>(
    (acc, code) => {
      const labels = LANGUAGES[code] as LangLabels;
      return {
        ...acc,
        [code]: labels[code],
      };
    },
    {} as LangLabels
  );

  useEffect(() => {
    if (!requestedLangCode || requestedLangCode !== currentLangCode) {
      return;
    }
    // the message is in the new language, as the rest of the page
    const language = languagesFlat[currentLangCode] ?? currentLangCode;
    setLanguageChangedMessage(
      getLocalizedOrDefaultLabel(
        'common',
        'footer.language-changed',
        `Lingua cambiata: ${language}`,
        { language }
      )
    );
    setRequestedLangCode(undefined);
  }, [currentLangCode, requestedLangCode]);

  return (
    <>
      <MuiFooter
        loggedUser={loggedUser}
        companyLink={{
          ...localizedPagoPALink,
          onClick: () => window.open(localizedPagoPALink.href, '_blank'),
        }}
        legalInfo={companyLegalInfo()}
        postLoginLinks={postLoginLinks({ accessibilityLink, sercqServiceStatementLink })}
        preLoginLinks={preLoginLinks({
          hasTermsOfService,
          accessibilityLink,
          privacyPolicyHref,
          termsOfServiceHref,
          sercqServiceStatementLink,
        })}
        languages={languagesFlat}
        currentLangCode={currentLangCode}
        onLanguageChanged={changeLanguageHandler}
        productsTitle={getLocalizedOrDefaultLabel('common', 'footer.products-title')}
      />
      {/* hidden live region: screen readers announce the language change */}
      <Box role="status" aria-live="polite" aria-atomic="true" sx={{ ...visuallyHidden }}>
        {languageChangedMessage}
      </Box>
    </>
  );
};

export default Footer;
