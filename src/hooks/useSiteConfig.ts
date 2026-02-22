import { useMemo } from "react";

// Import from the main theme.config.js to avoid duplication
const { getSiteConfig: getThemeConfigSiteInfo } = require('../../theme.config.js');

const getSiteConfig = () => {
  const siteInfo = getThemeConfigSiteInfo();
  return {
    ...siteInfo,
    ogImage: siteInfo.ogImage || `${siteInfo.url}/og-image.png`,
  };
};

export const useSiteConfig = () => {
  return useMemo(() => getSiteConfig(), []);
};

export type SiteConfig = ReturnType<typeof getSiteConfig>;
