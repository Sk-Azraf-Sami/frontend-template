import { I18N_LANGUAGES } from "common/constants";

import { enLocales } from "../../locales/en";

import { UpperSnakecase } from "./global";
import type { ValueOf } from "./value-of.type";

export type LocaleType = keyof typeof enLocales;

export type I18nLanguage = ValueOf<typeof I18N_LANGUAGES>;

export type UppercaseToRegularMappingLocaleKeys = {
  [K in LocaleType as UpperSnakecase<K>]: K;
};
