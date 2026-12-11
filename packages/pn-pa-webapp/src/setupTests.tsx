// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import { ReactNode } from 'react';
import { vi } from 'vitest';
import 'vitest-canvas-mock';

import { Configuration } from '@pagopa-pn/pn-commons';
import '@testing-library/jest-dom';
import { configure } from '@testing-library/react';

import { initAxiosClients } from './api/apiClients';
import { PhysicalAddressLookupConfig } from './models/NewNotification';
import { initStore } from './redux/store';
import { PaConfiguration } from './services/configuration.service';

// The start point of the page (hooks/usePageTitle.ts in pn-commons) repeats on purpose the page
// title for screen readers: the queries by text must find only the title shown in the page
configure({ defaultIgnore: 'script, style, #page-title-anchor' });

const originalWarn = console.warn;
// eslint-disable-next-line functional/immutable-data
console.warn = (...args) => {
  if (typeof args[0] === 'string' && args[0].includes('React Router Future Flag Warning')) {
    return;
  }
  originalWarn(...args);
};

beforeAll(() => {
  // jsdom does not implement scrollIntoView, so we mock it to avoid unhandled errors in tests
  // eslint-disable-next-line functional/immutable-data
  Element.prototype.scrollIntoView = vi.fn();
  Configuration.setForTest<PaConfiguration>({
    API_BASE_URL: 'https://mock-api-base-url',
    INACTIVITY_HANDLER_MINUTES: 0,
    ONE_TRUST_DRAFT_MODE: true,
    ONE_TRUST_PP: '365c84c5-9329-4ec5-89f5-e53572eda132',
    ONE_TRUST_TOS: 'b0da531e-8370-4373-8bd2-61ddc89e7fa6',
    OT_DOMAIN_ID: '29cc1c86-f2ef-494d-8242-9bec8009cd29',
    OT_SETTINGS_TOKEN: 'echaaduh12daweha78a684gha78=',
    PAGOPA_HELP_EMAIL: 'assistenza@pn.it',
    SELFCARE_BASE_URL: 'https://test.selfcare.pagopa.it',
    SELFCARE_SEND_PROD_ID: 'prod-pn-test',
    IS_PAYMENT_ENABLED: false,
    MIXPANEL_TOKEN: 'DUMMY',
    IS_MANUAL_SEND_ENABLED: true,
    IS_STATISTICS_ENABLED: true,
    WORK_IN_PROGRESS: false,
    API_B2B_LINK: 'https://test.b2b.pagopa.it',
    TAXONOMY_SEND_URL: 'https://test.taxonomy.pagopa.it',
    DOWNTIME_EXAMPLE_LINK: 'https://test.downtime.pagopa.it',
    LANDING_SITE_URL: 'https://test.landing.pagopa.it',
    PAYMENT_INFO_LINK: 'https://test.payment.pagopa.it',
    DEVELOPER_API_DOCUMENTATION_LINK: 'https://test.api.pagopa.it',
    PHYSICAL_ADDRESS_LOOKUP: PhysicalAddressLookupConfig.ON,
    ACCESSIBILITY_LINK: 'https://accessibility-link.it',
    SERCQ_SERVICE_STATEMENT_LINK: 'https://fake.sercq-service-statement.pagopa.it',
    STATISTICS_MAINTENANCE_DATES: '2025-08-14_2025-08-25',
    IS_NEW_TIMELINE_ENABLED: true,
    IS_NEW_TIMELINE_COPY_ENABLED: false,
    PARTNER_PORTAL_URL: 'https://test.partner.pagopa.it',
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
        language: 'it',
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
