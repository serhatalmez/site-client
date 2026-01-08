/* eslint-disable @typescript-eslint/ban-ts-comment */
/* eslint-disable no-console */
import "./globals.css";

import { GoogleTagManager } from "@next/third-parties/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import dynamic from "next/dynamic";
import { Bungee } from "next/font/google";
import localFont from "next/font/local";
import { Suspense } from "react";

import { BlockedPage } from "@/components/blocked";
import { AppChat } from "@/components/chat/app-chat";
import { AppSidebar } from "@/components/main-sidebar/main-sidebar";
import { AppSidebarThemeB } from "@/components/main-sidebar/main-sidebar-themeb";
import { AppSidebarThemeC } from "@/components/main-sidebar/main-sidebar-themec";
import { AppMobileNavbar } from "@/components/mobile-navbar/app-mobile-navbar";
import ModalsWrapper from "@/components/modals/modals-wrapper";
import { NotVerified } from "@/components/not-verified";
import { PageWrapper } from "@/components/page-wrapper";
import Providers from "@/components/providers";
import { SiteLoader } from "@/components/site-loader";
import { Toaster } from "@/components/toaster";
import { UserHydrator } from "@/components/user-hydrator";
import { SkinsbackContextProvider } from "@/contexts/SkinsbackContext";
import { getMeServer } from "@/features/user/server-domain";
import { generateLayoutMetadata } from "@/lib/generate-layout";
import { getSiteConfig } from "@/lib/site-config";
import { getSiteTheme } from "@/utils/get-theme";
import { getServerLocale } from "@/utils/locale";
import { i18n } from "@lingui/core";
import { Metadata } from "next";

const currentTheme = getSiteTheme();
const siteConfig = getSiteConfig();

const bungee = Bungee({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bungee",
});

const euclid = localFont({
  src: [
    {
      path: "../assets/fonts/Euclid-Circular-A-Light.woff2",
      weight: "300",
    },
    {
      path: "../assets/fonts/Euclid-Circular-A-Regular.woff2",
      weight: "400",
    },
    {
      path: "../assets/fonts/Euclid-Circular-A-Medium.woff2",
      weight: "500",
    },
    {
      path: "../assets/fonts/Euclid-Circular-A-SemiBold.woff2",
      weight: "600",
    },
    {
      path: "../assets/fonts/Euclid-Circular-A-Bold.woff2",
      weight: "700",
    },
  ],
  variable: "--font-euclid",
  display: "swap",
});

// TODO: Replace placeholder font files with actual Hype 1800 fonts
// const hype1800 = localFont({
//   src: [
//     {
//       path: "../assets/fonts/Hype1800-Regular.woff2",
//       weight: "400",
//     },
//     {
//       path: "../assets/fonts/Hype1800-Bold.woff2",
//       weight: "700",
//     },
//   ],
//   variable: "--font-hype1800",
//   display: "swap",
// });

// Select primary font based on theme configuration
// Temporarily using euclid for hype1800 until actual font files are added
const fontMap = { euclid, hype1800: euclid, bungee };
const primaryFont = fontMap[currentTheme.fonts.primary as keyof typeof fontMap] || euclid;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: `${siteConfig.siteName} — Play CS2 (CS:GO) Cases, Spin`,
  description: siteConfig.description,
  keywords: ["cs2", "cases", "skins", siteConfig.brandName.toLowerCase(), "gaming", "csgo"],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${siteConfig.url}/`,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: `${siteConfig.siteName} - Play CS2 (CS:GO) Cases and Spin`,
      },
    ],
    siteName: siteConfig.siteName,
    title: `${siteConfig.siteName} — Play CS2 (CS:GO) Cases, Spin`,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.siteName} — Play CS2 (CS:GO) Cases, Spin`,
    description: siteConfig.description,
    creator: "@csgoldbet",
    images: [siteConfig.ogImage],
  },
  alternates: {
    canonical: siteConfig.url,
  },
  robots: {
    index: true,
    follow: true,
  },
};

async function AppContent({ children }: { children: React.ReactNode }) {
  const user = await getMeServer().catch(() => null);
  const CrispWithNoSSR = dynamic(() => import("../components/crisp"));
  const currentTheme = getSiteTheme();
  return (
    <>
      <UserHydrator user={user} />
      <CrispWithNoSSR />

      <div className="max-w-screen relative z-10 flex min-h-screen">
        {currentTheme.sidebarTheme === "themeC" && <AppSidebarThemeC />}
        {currentTheme.sidebarTheme === "themeB" && <AppSidebarThemeB />}
        {currentTheme.sidebarTheme === "themeA" && <AppSidebar />}

        <Suspense fallback={null}>
          <ModalsWrapper />
        </Suspense>
        <Toaster />
        <main className="relative flex min-w-0 flex-1 flex-col">
          <PageWrapper user={user}>{children}</PageWrapper>
        </main>

        <AppChat />

        <AppMobileNavbar />
      </div>
    </>
  );
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = await getServerLocale();

  i18n.activate(locale);

  return (
    <html lang={locale}>
      <body
        className={`${primaryFont.className} ${bungee.variable} ${primaryFont.variable} relative min-h-screen bg-site-background`}
        data-mode="dark"
      >
        <Providers locale={locale}>
          <GoogleTagManager
            gtmId={process.env.NEXT_PUBLIC_GTM_ID || "GTM-56NNL4NG"}
          />
          <SpeedInsights />
          <SkinsbackContextProvider>
            {/* <WDYRWrapper> */}
            <BlockedPage />
            <NotVerified />

            <Suspense fallback={<SiteLoader />}>
              <AppContent>{children}</AppContent>
            </Suspense>
            {/* </WDYRWrapper> */}
          </SkinsbackContextProvider>
        </Providers>
      </body>
    </html>
  );
}
