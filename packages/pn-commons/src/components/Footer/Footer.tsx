import { useMemo } from 'react';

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
  const changeLanguageHandler = (langCode: LangCode) => {
    onLanguageChanged(langCode);
  };
  const currentLangCode = useMemo(() => getLangCode(currentLanguage), [currentLanguage]);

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

  return (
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
      // TODO A2-5292: enable after the mui-italia release that adds langSwitchAriaLabel.
      // Accessible name of the language button, in the language of the page
      // langSwitchAriaLabel={getLocalizedOrDefaultLabel(
      //   'common',
      //   'footer.select-language',
      //   'Seleziona lingua'
      // )}
      productsTitle={getLocalizedOrDefaultLabel('common', 'footer.products-title')}
    />
  );
};

export default Footer;
