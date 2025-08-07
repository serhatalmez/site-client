"use server";
import { cookies, headers } from "next/headers";

import {
  defaultLocale,
  isValidLocale,
  LOCALE_COOKIE_NAME,
  type ValidLocale,
} from "./valid-locales";

export async function getServerLocale(): Promise<ValidLocale> {
  const headersList = headers();
  const cookieStore = cookies();

  const headerLocale = (await headersList).get("x-locale");
  if (headerLocale && isValidLocale(headerLocale)) {
    return headerLocale;
  }

  const cookieLocale = (await cookieStore).get(LOCALE_COOKIE_NAME)?.value;
  if (cookieLocale && isValidLocale(cookieLocale)) {
    return cookieLocale;
  }

  return defaultLocale;
}

export async function setServerLocaleCookie(locale: ValidLocale) {
  const cookieStore = cookies();
  (await cookieStore).set(LOCALE_COOKIE_NAME, locale, {
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
  });
}
