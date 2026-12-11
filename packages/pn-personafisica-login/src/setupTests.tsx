// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import { ReactNode } from 'react';
import { vi } from 'vitest';

import { Configuration } from '@pagopa-pn/pn-commons';
import '@testing-library/jest-dom';
import { configure } from '@testing-library/react';

import { LoginConfiguration } from './services/configuration.service';

// The start point of the page (hooks/usePageTitle.ts in pn-commons) repeats on purpose the page
// title for screen readers: the queries by text must find only the title shown in the page
configure({ defaultIgnore: 'script, style, #page-title-anchor' });

// jsdom does not implement Element.scrollTo, which is used by some MUI components
// eslint-disable-next-line functional/immutable-data
Element.prototype.scrollTo = vi.fn() as unknown as typeof Element.prototype.scrollTo;

const originalWarn = console.warn;
// eslint-disable-next-line functional/immutable-data
console.warn = (...args) => {
  if (typeof args[0] === 'string' && args[0].includes('React Router Future Flag Warning')) {
    return;
  }
  originalWarn(...args);
};

beforeAll(async () => {
  Configuration.setForTest<LoginConfiguration>({
    MIXPANEL_TOKEN: 'ba1f5101fe34a61bb125cbfe587780d8',
    OT_DOMAIN_ID: 'fd5aef6f-a6d3-422b-87b7-aa5e2cb6510c-test',
    OT_SETTINGS_TOKEN: 'echaaduh12daweha78a684gha78=',
    PAGOPA_HELP_EMAIL: 'destinatari-send@assistenza.pagopa.it',
    PF_URL: 'https://cittadini.dev.notifichedigitali.it',
    SPID_TEST_ENV_ENABLED: true,
    SPID_VALIDATOR_ENV_ENABLED: true,
    SPID_CIE_ENTITY_ID: 'xx_servizicie_test',
    URL_API_LOGIN: 'https://hub-login.spid.dev.notifichedigitali.it',
    APP_IO_SITE: 'https://ioapp.it/',
    APP_IO_DOWNLOAD: 'https://continua.ioapp.it/',
    IS_SMART_APP_BANNER_ENABLED: true,
    ACCESSIBILITY_LINK: 'https://accessibility-link.it',
    ONE_IDENTITY_LOGIN_ENABLED: true,
    ONE_IDENTITY_BASE_URL: 'https://uat.oneid.pagopa.it',
    SERCQ_SERVICE_STATEMENT_LINK: 'https://fake.sercq-service-statement.pagopa.it',
    DIGITAL_IDENTITY_LINK: 'https://identitadigitale.gov.it/',
    ONE_IDENTITY_CDN_URL: 'https://assets.uat.oneid.pagopa.it',
    SPID_REQUEST_LINK: 'https://www.spid.gov.it/cos-e-spid/come-attivare-spid/',
    API_BASE_URL: 'https://mock-api-base-url/',
    ONE_IDENTITY_CIE_ENTITY_ID: 'https://mock-cie-entityID.it',
  });

  // mock translations
  vi.mock('react-i18next', () => ({
    // this mock makes sure any components using the translate hook can use it without a warning being shown
    useTranslation: () => ({
      t: (str: string, options?: { defaultValue: any }) => {
        if (Array.isArray(options?.defaultValue)) {
          return [str];
        }
        return str;
      },
      i18n: {
        language: 'it',
        changeLanguage: () => new Promise(() => {}),
      },
    }),
    Trans: (props: { i18nKey: string; components?: Array<ReactNode>; children?: ReactNode }) => (
      <>
        {props.i18nKey} {props.components?.map((c) => c)} {props.children}
      </>
    ),
    initReactI18next: {
      type: '3rdParty',
      init: () => {},
    },
  }));
});
