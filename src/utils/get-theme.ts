import { Theme } from "@/types/theme";

const { getTheme } = require("../../theme.config.js");

const getSiteTheme = () => {
  return getTheme() as Theme;
};

export { getSiteTheme };

