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
import { getServerLocale } from "@/utils/locale";
import { generateLayoutMetadata } from "@/lib/generate-layout";
import { i18n } from "@lingui/core";
import { Metadata } from "next";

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

export const metadata: Metadata = {
  metadataBase: new URL("https://csgold.gg"),
  title: "CSGOLD.gg — Play CS2 (CS:GO) Cases, Spin",
  description:
    "CSGOLD.gg is the ultimate destination for CS2 case opening and spinning. Experience the thrill of opening cases and winning amazing skins.",
  keywords: ["cs2", "cases", "skins", "csgold", "gaming", "csgo"],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://csgold.gg/",
    images: [
      {
        url: "https://csgold.gg/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "CSGOLD.gg - Play CS2 (CS:GO) Cases and Spin",
      },
    ],
    siteName: "CSGOLD.gg",
    title: "CSGOLD.gg — Play CS2 (CS:GO) Cases, Spin",
    description:
      "CSGOLD.gg is the ultimate destination for CS2 case opening and spinning. Experience the thrill of opening cases and winning amazing skins.",
  },
  twitter: {
    card: "summary_large_image",
    title: "CSGOLD.gg — Play CS2 (CS:GO) Cases, Spin",
    description:
      "CSGOLD.gg is the ultimate destination for CS2 case opening and spinning. Experience the thrill of opening cases and winning amazing skins.",
    creator: "@csgoldbet",
    images: ["https://csgold.gg/og-image.jpg"],
  },
  alternates: {
    canonical: "https://csgold.gg",
  },
  robots: {
    index: true,
    follow: true,
  },
};

async function AppContent({ children }: { children: React.ReactNode }) {
  const user = await getMeServer().catch(() => null);
  const CrispWithNoSSR = dynamic(() => import("../components/crisp"));

  return (
    <>
      <UserHydrator user={user} />
      <CrispWithNoSSR />

      <div className="max-w-screen relative z-10 flex min-h-screen">
        <AppSidebar />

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
        className={`${euclid.className} ${bungee.variable} relative min-h-screen bg-dark-4`}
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
