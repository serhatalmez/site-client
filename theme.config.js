// Theme configuration for multi-site support
// This file defines color schemes for different sites

const themes = {
  siteA: {
    name: "Site A - Gold Theme",
    colors: {
      yellow: {
        1: "#FDD869",
        2: "#FFC91A",
        3: "#E4A50C",
        4: "#4A3D13",
      },
      dark: {
        1: "#202430",
        2: "#181A22",
        3: "#15171E",
        4: "#13141B",
        5: "#101117",
      },
      light: {
        1: "#FFFFFF",
        2: "#9DA6C0",
        3: "#707689",
        4: "#5A6071",
        5: "#313643",
      },
      red: {
        1: "#FF7676",
        2: "#FF4D4D",
        3: "#B14141",
        4: "#4A1E20",
      },
      green: {
        1: "#58F67B",
        2: "#71E42A",
        3: "#51D600",
        4: "#21482C",
      },
      purple: {
        1: "#6B39FF",
        2: "#9C7BFF",
      },
      primary: {
        DEFAULT: "#FFC91A", // Gold
        hover: "#E4A50C",
        light: "#FDD869",
      },
      accent: {
        DEFAULT: "#6B39FF", // Purple
        light: "#9C7BFF",
      },
    },
  },
  siteB: {
    name: "Site B - Blue Theme",
    colors: {
      yellow: {
        1: "#69D4FD",
        2: "#1AA8FF",
        3: "#0C8AE4",
        4: "#133E4A",
      },
      dark: {
        1: "#1A2332",
        2: "#141822",
        3: "#111520",
        4: "#0E121B",
        5: "#0C0F17",
      },
      light: {
        1: "#FFFFFF",
        2: "#9DB5C0",
        3: "#708489",
        4: "#5A6A71",
        5: "#314043",
      },
      red: {
        1: "#FF7676",
        2: "#FF4D4D",
        3: "#B14141",
        4: "#4A1E20",
      },
      green: {
        1: "#58F67B",
        2: "#71E42A",
        3: "#51D600",
        4: "#21482C",
      },
      purple: {
        1: "#1AA8FF",
        2: "#69D4FD",
      },
      primary: {
        DEFAULT: "#1AA8FF", // Blue
        hover: "#0C8AE4",
        light: "#69D4FD",
      },
      accent: {
        DEFAULT: "#1AA8FF", // Blue
        light: "#69D4FD",
      },
    },
  },
};

// Get theme based on environment variable
const getTheme = () => {
  const themeName = process.env.NEXT_PUBLIC_SITE_THEME || "siteA";
  return themes[themeName] || themes.siteA;
};

module.exports = {
  themes,
  getTheme,
};
