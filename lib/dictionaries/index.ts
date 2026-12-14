import tr from "./tr";
import en from "./en";
import type { Locale } from "../i18n";

export type { Dictionary } from "./tr";

const dictionaries = { tr, en };

export const getDictionary = (lang: Locale) => dictionaries[lang];
