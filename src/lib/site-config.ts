// Server-side site configuration utility
// Imports from the main theme.config.js to avoid duplication
const { getSiteConfig: getThemeConfigSiteInfo } = require('../../theme.config.js');

export const getSiteConfig = () => {
  const siteInfo = getThemeConfigSiteInfo();
  return {
    ...siteInfo,
    ogImage: siteInfo.ogImage || `${siteInfo.url}/og-image.png`,
  };
};

export type SiteConfig = ReturnType<typeof getSiteConfig>;
