import { createInstance } from 'i18next';
import Backend from 'i18next-http-backend';
import LanguageDetector from 'i18next-browser-languagedetector';
import { initReactI18next } from 'react-i18next';

export const supportedLngs = ['en', 'ua'];

export const defaultNS = 'common';
export const preloadedNS = ['common', 'errors'];

export const i18n = createInstance();

const convertDetectedLanguage = (lng) => (lng.toLowerCase().startsWith('uk') ? 'ua' : lng);

const htmlLang = (lng) => (lng === 'ua' ? 'uk' : lng);

i18n
  .use(Backend)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: 'en',
    debug: false,
    supportedLngs,
    ns: preloadedNS,
    defaultNS,
    detection: { convertDetectedLanguage },
    interpolation: {
      escapeValue: false,
    },
  });

i18n.on('languageChanged', (lng) => {
  document.documentElement.lang = htmlLang(lng);
});

export default i18n;
