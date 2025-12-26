const { getTheme } = require('../../theme.config.js');
const currentTheme = getTheme();
const eventMode = currentTheme.eventMode || false;
const siteTheme = process.env.NEXT_PUBLIC_SITE_THEME;

const settings = {
  eventMode,
  siteTheme,
};

export { settings };

