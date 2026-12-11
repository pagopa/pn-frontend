import { ReactNode } from 'react';
import { vi } from 'vitest';

import '@testing-library/jest-dom';
import { configure } from '@testing-library/react';

// The start point of the page (hooks/usePageTitle.ts in pn-commons) repeats on purpose the page
// title for screen readers: the queries by text must find only the title shown in the page
configure({ defaultIgnore: 'script, style, #page-title-anchor' });

beforeAll(() => {
  // mock translations: keep the real react-i18next implementation but stub the
  // Trans component so tests can assert on the i18n key without a full i18n setup
  vi.mock('react-i18next', async (importOriginal) => {
    const original = await importOriginal<typeof import('react-i18next')>();

    return {
      ...original,
      Trans: (props: {
        ns?: string;
        i18nKey: string;
        t?: () => string;
        components?: Array<ReactNode> | Record<string, ReactNode>;
      }) => (
        <>
          {props.ns} {props.t ? '' : props.i18nKey} {props.t?.()}{' '}
          {Object.values(props.components ?? {}).map((c) => c)}
        </>
      ),
    };
  });
});
