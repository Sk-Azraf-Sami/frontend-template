import { I18N_LANGUAGES } from "common/constants";
import { I18nLanguage } from "common/types";
import i18next from "i18next";
import { enLocales } from "locales/en";
import { initReactI18next } from "react-i18next";

export const initI18n = () => {
  i18next.use(initReactI18next).init({
    lng: I18N_LANGUAGES.EN, // if you're using a language detector, do not define the lng option
    fallbackLng: I18N_LANGUAGES.EN,
    debug: true,
    resources: {
      [I18N_LANGUAGES.EN]: {
        translation: enLocales,
      },
    },
  });
};

export const changeLanguage = (language: I18nLanguage) => {
  i18next.changeLanguage(language);
};
