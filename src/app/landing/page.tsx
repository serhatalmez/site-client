import Landing from "./components/landing-page";
import LandingThemeC from "./components/themeC/landing-page";

const LandingPage = () => {
  const currentTheme = process.env.NEXT_PUBLIC_SITE_THEME
  console.log("Current Site Theme:", currentTheme);
  if (currentTheme === "siteC") {
    console.log("Rendering Landing Page for Site C - Diamonds Theme");
    return <LandingThemeC useAlternative={false} />;
  }
  return <Landing useAlternative={true} />;
};

export default LandingPage;
