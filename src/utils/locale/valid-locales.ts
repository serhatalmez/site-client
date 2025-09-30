const validLocales = ["en", "pt"] as const;

type ValidLocale = (typeof validLocales)[number];

const defaultLocale: ValidLocale = "en";

const LOCALE_COOKIE_NAME = "csgold-locale";
const LOCALE_QUERY_PARAM = "lang";

interface LanguageConfig {
  code: ValidLocale;
  name: string;
  nativeName: string;
  flag: string;
  dir: "ltr" | "rtl";
}

const languageConfigs: Record<ValidLocale, LanguageConfig> = {
  en: {
    code: "en",
    name: "English",
    nativeName: "English",
    flag: "US",
    dir: "ltr",
  },
  pt: {
    code: "pt",
    name: "Portuguese",
    nativeName: "Português",
    flag: "BR",
    dir: "ltr",
  },
};

function isValidLocale(locale: string): locale is ValidLocale {
  return validLocales.includes(locale as ValidLocale);
}

export {
  defaultLocale,
  isValidLocale,
  languageConfigs,
  LOCALE_COOKIE_NAME,
  LOCALE_QUERY_PARAM,
  validLocales,
};

export type { LanguageConfig, ValidLocale };
