const siteTheme = process.env.NEXT_PUBLIC_SITE_THEME || "siteA";

export function getTheme() {
  return siteTheme;
}