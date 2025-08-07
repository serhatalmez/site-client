"use client";

import {
  defaultLocale,
  isValidLocale,
  LOCALE_COOKIE_NAME,
  LOCALE_QUERY_PARAM,
  type ValidLocale,
} from "./valid-locales";

export function getLocaleFromQuery(): ValidLocale | null {
  if (typeof window === "undefined") return null;

  const params = new URLSearchParams(window.location.search);
  const locale = params.get(LOCALE_QUERY_PARAM);

  return locale && isValidLocale(locale) ? locale : null;
}

export function getLocaleFromCookie(): ValidLocale | null {
  if (typeof document === "undefined") return null;

  const cookies = document.cookie.split(";");
  const localeCookie = cookies
    .find((cookie) => cookie.trim().startsWith(`${LOCALE_COOKIE_NAME}=`))
    ?.split("=")[1];

  return localeCookie && isValidLocale(localeCookie) ? localeCookie : null;
}

export function getClientLocale(): ValidLocale {
  const queryLocale = getLocaleFromQuery();
  if (queryLocale) return queryLocale;

  const cookieLocale = getLocaleFromCookie();
  if (cookieLocale) return cookieLocale;

  return defaultLocale;
}

export function setClientLocaleCookie(locale: ValidLocale) {
  const maxAge = 60 * 60 * 24 * 365;
  document.cookie = `${LOCALE_COOKIE_NAME}=${locale}; max-age=${maxAge}; path=/; samesite=lax${
    window.location.protocol === "https:" ? "; secure" : ""
  }`;
}

export function changeLocale(locale: ValidLocale) {
  setClientLocaleCookie(locale);

  const url = new URL(window.location.href);
  url.searchParams.set(LOCALE_QUERY_PARAM, locale);

  window.location.href = url.toString();
}
