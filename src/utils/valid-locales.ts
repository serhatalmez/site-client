export const validLocales = ["en-US", "pt-PT"] as const;

export type ValidLocale = (typeof validLocales)[number];

export const defaultLocale: ValidLocale = "en-US";

export interface LanguageConfig {
  code: ValidLocale;
  name: string;
  nativeName: string;
  flag: string;
  dir: "ltr" | "rtl";
}

export const languageConfigs: Record<ValidLocale, LanguageConfig> = {
  "en-US": {
    code: "en-US",
    name: "English",
    nativeName: "English",
    flag: "🇺🇸",
    dir: "ltr",
  },
  "pt-PT": {
    code: "pt-PT",
    name: "Portuguese",
    nativeName: "Português",
    flag: "🇵🇹",
    dir: "ltr",
  },
};

export function isValidLocale(locale: string): locale is ValidLocale {
  return validLocales.includes(locale as ValidLocale);
}

export function getLocaleFromPathname(pathname: string): ValidLocale {
  const locale = pathname.split("/")[1];
  return isValidLocale(locale) ? locale : defaultLocale;
}

export function removeLocaleFromPathname(pathname: string): string {
  const segments = pathname.split("/");
  if (segments.length > 1 && isValidLocale(segments[1])) {
    return "/" + segments.slice(2).join("/");
  }
  return pathname;
}

export function addLocaleToPathname(
  pathname: string,
  locale: ValidLocale,
): string {
  const pathWithoutLocale = removeLocaleFromPathname(pathname);
  return `/${locale}${pathWithoutLocale === "/" ? "" : pathWithoutLocale}`;
}
