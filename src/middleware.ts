import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

import { validLocales } from "./utils/valid-locales";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const pathSegments = pathname.split("/").filter(Boolean);
  const firstSegment = pathSegments[0] || "";

  const foundLocale = validLocales.find(
    (locale) => locale.toLowerCase() === firstSegment.toLowerCase(),
  );

  if (!foundLocale) {
    const acceptLanguage = request.headers.get("accept-language") || "";
    const preferredLocale =
      acceptLanguage
        .split(",")
        .map((lang) => lang.split(";")[0].trim())
        .find((lang) => validLocales.includes(lang)) || "en-US";

    const newUrl = new URL(`/${preferredLocale}${pathname}`, request.url);
    return NextResponse.redirect(newUrl);
  }

  if (foundLocale && firstSegment !== foundLocale) {
    const restOfPath = pathSegments.slice(1).join("/");
    const normalizedPath = `/${foundLocale}${restOfPath ? "/" + restOfPath : ""}`;
    const newUrl = new URL(normalizedPath, request.url);
    return NextResponse.redirect(newUrl);
  }

  // Continue with the request and check if it results in 404
  const response = NextResponse.next();

  // Add a header to track the original pathname for 404 handling
  response.headers.set("x-original-pathname", pathname);

  return response;
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|assets|public|static|files|uploads|.*\\..*).*)",
  ],
};
