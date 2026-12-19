import { createContext, useContext, useEffect, useMemo, useState } from 'react';

import rawTranslations from './translations.json';

const translations = rawTranslations;
const STORAGE_KEY = 'urmusclemate.website.language';

export const LANGUAGES = [
  { code: 'en', native: 'English', rtl: false },
  { code: 'el', native: 'Ελληνικά', rtl: false },
  { code: 'it', native: 'Italiano', rtl: false },
  { code: 'de', native: 'Deutsch', rtl: false },
  { code: 'fi', native: 'Suomi', rtl: false },
  { code: 'ja', native: '日本語', rtl: false },
  { code: 'ko', native: '한국어', rtl: false },
  { code: 'es', native: 'Español', rtl: false },
  { code: 'fr', native: 'Français', rtl: false },
  { code: 'pt-PT', native: 'Português', rtl: false },
  { code: 'pt-BR', native: 'Português (Brasil)', rtl: false },
  { code: 'nl-BE', native: 'Nederlands (België)', rtl: false },
  { code: 'ar-SA', native: 'العربية (السعودية)', rtl: true },
  { code: 'ar-AE', native: 'العربية (الإمارات)', rtl: true },
];

const normalize = (text) => text.replace(/\s+/g, ' ').trim();
const I18nContext = createContext(null);

function translate(language, text) {
  if (language === 'en') return text;
  const dictionary = translations[language];
  if (!dictionary) return text;
  return dictionary[normalize(text)] ?? text;
}

export function I18nProvider({ children }) {
  const [language, setLanguageState] = useState(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      return LANGUAGES.some((option) => option.code === stored) ? stored : 'en';
    } catch {
      return 'en';
    }
  });

  const value = useMemo(() => {
    const t = (text) => translate(language, text);
    const setLanguage = (code) => {
      if (!LANGUAGES.some((option) => option.code === code)) return;
      setLanguageState(code);
      try {
        window.localStorage.setItem(STORAGE_KEY, code);
      } catch {
        // Storage can be unavailable in private browsing; language still works for this page.
      }
    };
    const option = LANGUAGES.find((item) => item.code === language) ?? LANGUAGES[0];
    return { language, setLanguage, t, rtl: option.rtl };
  }, [language]);

  useEffect(() => {
    document.documentElement.lang = value.language;
    document.documentElement.dir = value.rtl ? 'rtl' : 'ltr';
  }, [value.language, value.rtl]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) throw new Error('useI18n must be used inside I18nProvider');
  return context;
}

export function LanguageSelect() {
  const { language, setLanguage, t } = useI18n();
  return (
    <select
      className="languageSelect"
      aria-label={t('Language')}
      value={language}
      onChange={(event) => setLanguage(event.target.value)}>
      {LANGUAGES.map((option) => (
        <option key={option.code} value={option.code}>
          {option.native}
        </option>
      ))}
    </select>
  );
}
