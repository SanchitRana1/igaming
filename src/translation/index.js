import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { defaultLanguage } from '@component/layout/LanguageSelector/constant';
import { getLocalLanguage } from '@helpers/cookie.helpers';
import lanugages from './locales/index';

i18n.use(initReactI18next).init({
  resources: lanugages,
  lng: getLocalLanguage()?.toLowerCase() || defaultLanguage?.toLowerCase(),
  fallbackLng: defaultLanguage?.toLowerCase(),
  interpolation: {
    escapeValue: false,
  },
});
export const translateLanguage = (text) => i18n.t(text);
export default i18n;
