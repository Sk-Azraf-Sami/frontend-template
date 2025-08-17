import { LocaleType } from "common/types";
import { ObjectDotNotation } from "common/types/object";
import { useTranslation } from "react-i18next";

import { enLocales } from "../../locales/en";

type DynamicLocaleParams = Record<string, string | number>;

/**
 * @name useLocales
 * @type hook
 * @summary Hook for getting localization translation by top upper level key
 * @description
 * This hook accept one param of top level key of tranlation
 * hook will return object of locale and dynamic locale
 * - locale: it will object of nested tranlations
 * - dynamicLocale : it will accept param of keys of translation and return translation
 * @param params
 * @returns {{locale, dynamicLocale}}
 */

export const useLocales = <T extends LocaleType>(params: T) => {
  const { t } = useTranslation();

  /**
   * @name dynamicLocale
   * @kind function
   * @summary Function accept params key of dot separation of locale and return tranlation
   * @param key
   * @param value
   * @returns {string}
   */
  const dynamicLocale = (
    key: ObjectDotNotation<(typeof enLocales)[T]>,
    value?: DynamicLocaleParams,
  ): string => {
    const translationKey = `${params}.${key}`;
    return t(translationKey, value);
  };

  const locale = t(params, { returnObjects: true });
  return {
    locale: locale as (typeof enLocales)[T],
    dynamicLocale,
  };
};
