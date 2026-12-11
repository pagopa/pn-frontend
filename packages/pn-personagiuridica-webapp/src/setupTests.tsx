// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import { ReactNode } from 'react';
import { vi } from 'vitest';

import { Configuration } from '@pagopa-pn/pn-commons';
import '@testing-library/jest-dom';
import { configure } from '@testing-library/react';

import { initAxiosClients } from './api/apiClients';
import { initStore } from './redux/store';
import { PgConfiguration } from './services/configuration.service';

// The start point of the page (hooks/usePageTitle.ts in pn-commons) repeats on purpose the page
// title for screen readers: the queries by text must find only the title shown in the page
configure({ defaultIgnore: 'script, style, #page-title-anchor' });

// This is a workaround related to this issue https://github.com/nickcolley/jest-axe/issues/147
const { getComputedStyle } = window;
// eslint-disable-next-line functional/immutable-data
window.getComputedStyle = (elt) => getComputedStyle(elt);

const originalWarn = console.warn;
// eslint-disable-next-line functional/immutable-data
console.warn = (...args) => {
  if (typeof args[0] === 'string' && args[0].includes('React Router Future Flag Warning')) {
    return;
  }
  originalWarn(...args);
};

export const mockLanguageConfig = {
  current: 'it',
};

beforeAll(async () => {
  Configuration.setForTest<PgConfiguration>({
    API_BASE_URL: 'https://webapi.test.notifichedigitali.it/',
    INACTIVITY_HANDLER_MINUTES: 0,
    ONE_TRUST_DRAFT_MODE: false,
    ONE_TRUST_PP: 'mocked-id',
    ONE_TRUST_TOS: 'mocked-id',
    ONE_TRUST_SERCQ_SEND_DRAFT_MODE: false,
    ONE_TRUST_TOS_SERCQ_SEND: 'mocked-id-sercq-send',
    OT_DOMAIN_ID: '29cc1c86-f2ef-494d-8242-9bec8009cd29',
    OT_SETTINGS_TOKEN: 'echaaduh12daweha78a684gha78=',
    PAGOPA_HELP_EMAIL: 'assistenza@pn.it',
    MIXPANEL_TOKEN: 'DUMMY',
    SELFCARE_BASE_URL: 'https://test.selfcare.pagopa.it',
    DELEGATIONS_TO_PG_ENABLED: true,
    LANDING_SITE_URL: 'https://www.notifichedigitali.it',
    IS_DOD_ENABLED: true,
    IS_B2B_ENABLED: true,
    ONE_TRUST_MASSIVI_DRAFT_MODE: false,
    ONE_TRUST_TOS_MASSIVI: '39cc1c86-f2ef-494d-8242-9bec8009cd23',
    WORK_IN_PROGRESS: false,
    F24_DOWNLOAD_WAIT_TIME: 0,
    DOWNTIME_EXAMPLE_LINK: 'https://www.example.com',
    SELFCARE_CDN_URL: 'https://cdn.selfcare.pagopa.it',
    ACCESSIBILITY_LINK: 'https://accessibility-link.it',
    NOTIFICATION_CANCELLED_HELP_LINK: 'https://fake.notification-cancelled-help.pagopa.it',
    NOTIFICATION_COST_DETAILS_ASSISTANCE_LINK:
      'https://fake.notification-cost-details-assistance.pagopa.it',
    SERCQ_SERVICE_STATEMENT_LINK: 'https://fake.sercq-service-statement.pagopa.it',
    FACSIMILE_EN: 'https://fake.facsimile-en.pagopa.it',
    FACSIMILE_FR: 'https://fake.facsimile-fr.pagopa.it',
    FACSIMILE_DE: 'https://fake.facsimile-de.pagopa.it',
    FACSIMILE_SL: 'https://fake.facsimile-sl.pagopa.it',
    NOTIFICATION_PERFECTION_LINK: 'https://fake.notification-perfection.pagopa.it',
    IS_NEW_TIMELINE_ENABLED: true,
    IS_NEW_TIMELINE_COPY_ENABLED: false,
  });
  initStore(false);
  initAxiosClients();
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
        language: mockLanguageConfig.current,
        changeLanguage: () => new Promise(() => {}),
      },
    }),
    Trans: (props: { i18nKey: string; components?: Array<ReactNode> }) => (
      <>
        {props.i18nKey} {props.components?.map((c) => c)}
      </>
    ),
    initReactI18next: {
      type: '3rdParty',
      init: () => {},
    },
  }));
});
