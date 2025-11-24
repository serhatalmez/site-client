import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

import { defaultLocale, isValidLocale } from "../utils/locale/valid-locales";

const LOCALE_COOKIE_NAME = "csgold-locale";
const LOCALE_QUERY_PARAM = "lang";

export async function middleware(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const response = NextResponse.next();

  const queryLocale = searchParams.get(LOCALE_QUERY_PARAM);

  const cookieLocale = request.cookies.get(LOCALE_COOKIE_NAME)?.value;

  const acceptLanguage = request.headers.get("accept-language") || "";
  const browserLocale = acceptLanguage
    .split(",")
    .map((lang) => lang.split(";")[0].trim())
    .find((lang) => isValidLocale(lang));

  let locale = defaultLocale;

  const setLocaleCookie = (loc: string) => {
    response.cookies.set(LOCALE_COOKIE_NAME, loc, {
      maxAge: 60 * 60 * 24 * 365,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
    });
  };

  if (queryLocale && isValidLocale(queryLocale)) {
    locale = queryLocale;
    setLocaleCookie(locale);
  } else if (cookieLocale && isValidLocale(cookieLocale)) {
    locale = cookieLocale;
  } else if (browserLocale) {
    locale = browserLocale;
    setLocaleCookie(locale);
  }

  const authValid = request.cookies.get("auth-valid")?.value === "true";

  response.headers.set("x-locale", locale);
  response.headers.set("x-original-pathname", request.nextUrl.pathname);
  response.headers.set("x-auth-valid", authValid ? "true" : "false");

  if (queryLocale && isValidLocale(queryLocale)) {
    const newUrl = new URL(request.url);
    newUrl.searchParams.delete(LOCALE_QUERY_PARAM);
    return NextResponse.redirect(newUrl, {
      headers: response.headers,
      status: 302,
    });
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|assets|public|static|files|uploads|.*\\..*).*)",
  ],
};
