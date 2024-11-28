import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from "i18next-browser-languagedetector";
import { getLocalLanguage } from 'helpers/localstorage.helpers'
import { LANGUAGES } from 'constants/index'
import * as locales from './locales/index'

i18n.use(initReactI18next).use(LanguageDetector).use(initReactI18next).init({
  resources: {
    ...Object.entries(locales).reduce(
      (acc, [key, value]) => ({
        ...acc,
        [key]: {
          translation: value
        },
      })),
  },
  nsSeparator: ".",
  ignoreJSONStructure: true,
  // keySeparator: false,
  debug: false,
  interpolation: {
    escapeValue: false // not needed for react as it escapes by default
  },
  react: {
    useSuspense: false
  },
  lng: getLocalLanguage() || LANGUAGES[0].languageCode, // by default english language
  fallbackLng: LANGUAGES[0].languageCode
})

export default i18n
