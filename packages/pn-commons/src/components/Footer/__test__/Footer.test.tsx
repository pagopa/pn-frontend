import { i18n as i18nInterface } from 'i18next';
import { vi } from 'vitest';

import { LangCode, LangLabels, Languages } from '@pagopa/mui-italia';

import { fireEvent, render, screen, waitFor } from '../../../test-utils';
import { LANGUAGES, pagoPALink, postLoginLinks } from '../../../utility/costants';
import Footer from '../Footer';

const mockOpenFn = vi.fn();

const i18n: Partial<i18nInterface> = {
  language: 'it',
  changeLanguage: (lang: string) =>
    new Promise(() => {
      sessionStorage.setItem('lang', lang);
      i18n.language = lang;
    }),
};

const accessibilityLink = 'accessibility-link.it';
const sercqServiceStatementLink = 'sercq-service-statement-link.it';

describe('Footer Component', () => {
  beforeAll(() => {
    vi.stubGlobal('open', mockOpenFn);
  });

  afterAll((): void => {
    vi.unstubAllGlobals();
  });

  it('renders footer', () => {
    // render component
    const { getAllByRole, getByRole } = render(
      <Footer
        currentLanguage={i18n.language ?? 'it'}
        loggedUser={true}
        accessibilityLink={accessibilityLink}
        sercqServiceStatementLink={sercqServiceStatementLink}
      />
    );
    const buttons = getAllByRole('link');
    expect(buttons).toHaveLength(5);
    buttons.forEach((button, index) => {
      if (index === 0) {
        expect(button).toHaveTextContent('PagoPA');
        expect(button).toHaveAttribute('aria-label', pagoPALink().ariaLabel);
      } else {
        expect(button).toHaveTextContent(
          postLoginLinks({ accessibilityLink, sercqServiceStatementLink })[index - 1].label
        );
      }
    });
    const dropdownLanguageButton = getByRole('button');
    expect(dropdownLanguageButton).toBeInTheDocument();
    expect(dropdownLanguageButton).toHaveTextContent((LANGUAGES.it as LangLabels).it); // language 'it' is default selected
  });

  it('clicks on company link', () => {
    const { getAllByRole } = render(
      <Footer
        currentLanguage={i18n.language ?? 'it'}
        loggedUser={true}
        accessibilityLink={accessibilityLink}
        sercqServiceStatementLink={sercqServiceStatementLink}
      />
    );
    const buttons = getAllByRole('link');
    fireEvent.click(buttons[0]);
    const localizedPagoPALink = pagoPALink();
    expect(mockOpenFn).toHaveBeenCalledTimes(1);
    expect(mockOpenFn).toHaveBeenCalledWith(localizedPagoPALink.href, '_blank');
  });

  it('change language', async () => {
    const { getByRole, rerender } = render(
      <Footer
        loggedUser={true}
        currentLanguage={i18n.language ?? 'it'}
        onLanguageChanged={(langCode) => i18n.changeLanguage!(langCode)}
        accessibilityLink={accessibilityLink}
        sercqServiceStatementLink={sercqServiceStatementLink}
      />
    );
    let dropdownLanguageButton = getByRole('button');
    let expectedLanguagesLabels: string[] = (Object.keys(LANGUAGES) as LangCode[]).map(
      (langCode) => (LANGUAGES[langCode] as LangLabels)[langCode]!
    );
    // open the dropdown
    fireEvent.click(dropdownLanguageButton);
    let languageSelector = screen.getByRole('presentation');
    expect(languageSelector).toBeInTheDocument();
    let languageOptions = languageSelector?.querySelectorAll('ul li');
    expect(languageOptions).toHaveLength(expectedLanguagesLabels.length);
    // check the dropdown languages - by default the it language is selected
    languageOptions.forEach((option, index) => {
      expect(option).toHaveTextContent(expectedLanguagesLabels[index]);
    });
    // select a language - we assume that the languages array has at least a length of 3
    fireEvent.click(languageOptions[2]);
    await waitFor(() => {
      expect(languageSelector).not.toBeInTheDocument();
    });
    // check that the right language is selected
    const languageCode = Object.keys(LANGUAGES)[2] as keyof Languages;
    expect(sessionStorage.getItem('lang')).toBe(languageCode);
    expect(i18n.language).toBe(languageCode);
    // simulate rerendering due to language change
    rerender(
      <Footer
        loggedUser={true}
        currentLanguage={i18n.language ?? 'it'}
        accessibilityLink={accessibilityLink}
        sercqServiceStatementLink={sercqServiceStatementLink}
      />
    );
    dropdownLanguageButton = getByRole('button');
    expect(dropdownLanguageButton).toHaveTextContent(Object.values(LANGUAGES[languageCode]!)[2]);
    // check the dropdown languages
    fireEvent.click(dropdownLanguageButton);
    languageSelector = screen.getByRole('presentation');
    languageOptions = languageSelector?.querySelectorAll('ul li');
    languageOptions.forEach((option, index) => {
      expect(option).toHaveTextContent(expectedLanguagesLabels[index]);
    });
  });

  it('announces the language change', async () => {
    const onLanguageChanged = vi.fn();
    const { getByRole, rerender } = render(
      <Footer
        loggedUser={true}
        currentLanguage="it"
        onLanguageChanged={onLanguageChanged}
        accessibilityLink={accessibilityLink}
        sercqServiceStatementLink={sercqServiceStatementLink}
      />
    );
    const status = getByRole('status');
    expect(status).toBeEmptyDOMElement();
    // select a language - we assume that the languages array has at least a length of 2
    const languageCode = Object.keys(LANGUAGES)[1] as LangCode;
    fireEvent.click(getByRole('button'));
    fireEvent.click(screen.getByRole('presentation').querySelectorAll('ul li')[1]);
    expect(onLanguageChanged).toHaveBeenCalledWith(languageCode);
    // nothing is announced until the page is in the new language
    expect(status).toBeEmptyDOMElement();
    // simulate rerendering due to language change
    rerender(
      <Footer
        loggedUser={true}
        currentLanguage={languageCode}
        onLanguageChanged={onLanguageChanged}
        accessibilityLink={accessibilityLink}
        sercqServiceStatementLink={sercqServiceStatementLink}
      />
    );
    const languageLabel = (LANGUAGES[languageCode] as LangLabels)[languageCode];
    await waitFor(() => {
      expect(status).toHaveTextContent(`Lingua cambiata: ${languageLabel}`);
    });
  });

  it('does not announce anything if the language is not changed', () => {
    const { getByRole } = render(
      <Footer
        loggedUser={true}
        currentLanguage="it"
        accessibilityLink={accessibilityLink}
        sercqServiceStatementLink={sercqServiceStatementLink}
      />
    );
    // select the current language
    fireEvent.click(getByRole('button'));
    fireEvent.click(screen.getByRole('presentation').querySelectorAll('ul li')[0]);
    expect(getByRole('status')).toBeEmptyDOMElement();
  });

  it('check language when sessionStorage is initially set', async () => {
    // we assume that the languages array has at least a length of 4
    const languageCode = Object.keys(LANGUAGES)[3] as keyof Languages;
    i18n.language = languageCode;
    const { getByRole } = render(
      <Footer
        loggedUser={true}
        currentLanguage={i18n.language}
        accessibilityLink={accessibilityLink}
        sercqServiceStatementLink={sercqServiceStatementLink}
      />
    );
    const dropdownLanguageButton = getByRole('button');
    const expectedLanguagesLabels: string[] = (Object.keys(LANGUAGES) as LangCode[]).map(
      (langCode) => (LANGUAGES[langCode] as LangLabels)[langCode]!
    );
    expect(dropdownLanguageButton).toHaveTextContent(Object.values(LANGUAGES[languageCode]!)[3]);
    // open the dropdown
    fireEvent.click(dropdownLanguageButton);
    const languageSelector = screen.getByRole('presentation');
    const languageOptions = languageSelector?.querySelectorAll('ul li');
    // check the dropdown languages
    languageOptions.forEach((option, index) => {
      expect(option).toHaveTextContent(expectedLanguagesLabels[index]);
    });
  });
});
