import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { getLocalLanguage } from '../helpers/cookie.helpers';
import lanugages from './locales/index';
import { defaultLanguage } from '../components/layout/LanguageSelector/constant';

i18n.use(initReactI18next).init({
  resources: lanugages,
  lng: getLocalLanguage()?.toLowerCase() || defaultLanguage?.toLowerCase(),
  fallbackLng: defaultLanguage?.toLowerCase(),
  interpolation: {
    escapeValue: false,
  },
});
export const translateLanguage = (text) => i18n.t(text) || text;
export default i18n;
