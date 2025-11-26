import "./globals.css";

import { GoogleTagManager } from "@next/third-parties/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import dynamic from "next/dynamic";
import { Bungee } from "next/font/google";
import localFont from "next/font/local";
import { Suspense } from "react";

import { BlockedPage } from "@/components/blocked";
import { AppChat } from "@/components/chat/app-chat";
import Footer from "@/components/footer";
import { Header } from "@/components/header/header";
import { AppSidebar } from "@/components/main-sidebar/main-sidebar";
import { AppMobileNavbar } from "@/components/mobile-navbar/app-mobile-navbar";
import ModalsWrapper from "@/components/modals/modals-wrapper";
import { NotVerified } from "@/components/not-verified";
import Providers from "@/components/providers";
import { SiteLoader } from "@/components/site-loader";
import { Toaster } from "@/components/toaster";
import { SkinsbackContextProvider } from "@/contexts/SkinsbackContext";
import { getServerLocale } from "@/utils/locale";
import axios from "axios";
import { PAGE_BY_SLUG_QUERY } from "@/config/sanity/queries";
import { client } from "@/config/sanity/client";
import { PageFooter } from "@/components/page-footer";
import { GetStaticProps } from "next";
import { headers } from "next/headers";
import { i18n } from "@lingui/core";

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

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const CrispWithNoSSR = dynamic(() => import("../components/crisp"));
  const locale = await getServerLocale();
  i18n.activate(locale);

  return (
    <html lang={locale}>
      <head>
        {/* <script src="https://unpkg.com/react-scan/dist/auto.global.js" /> */}
        {/* rest of your scripts go under */}
      </head>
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
            <SiteLoader />
            <CrispWithNoSSR />

            <div className="max-w-screen relative z-10 flex min-h-screen">
              <AppSidebar />
              <Suspense fallback={null}>
                <ModalsWrapper />
              </Suspense>
              <Toaster />
              <main className="relative flex min-w-0 flex-1 flex-col">
                <div className={`relative flex w-full flex-col max-md:pb-16`}>
                  <div className="sticky top-0 z-[99] flex w-full justify-center bg-transparent">
                    <Header />
                  </div>
                  <div className="flex min-h-[calc(100vh-60px)] w-full max-w-full justify-center py-8">
                    {children}
                    {/* <PageFooter /> */}
                  </div>
                  <Footer />
                </div>
              </main>
              <AppChat />
              <AppMobileNavbar />
            </div>
            {/* </WDYRWrapper> */}
          </SkinsbackContextProvider>
        </Providers>
      </body>
    </html>
  );
}
