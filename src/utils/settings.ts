const { getTheme, getThemeName } = require("../../theme.config.js");
const currentTheme = getTheme();
const themeName = getThemeName();
const eventMode = currentTheme.eventMode || false;
const siteTheme = process.env.NEXT_PUBLIC_SITE_THEME;

const settings = {
  theme: currentTheme,
  themeName: themeName,
  siteTheme: siteTheme,
  eventMode: eventMode,
};

export { settings };

