import "@/app/globals.css";

import { GoogleTagManager } from "@next/third-parties/google";
import { Loader2 } from "lucide-react";
import type { Metadata } from "next";
import dynamic from "next/dynamic";
import localFont from "next/font/local";
import React, { Suspense } from "react";

import { BlockedPage } from "@/components/blocked";
import { AppChat } from "@/components/chat/app-chat";
import { MaintenancePage } from "@/components/maintenance";
import { AppMobileNavbar } from "@/components/mobile-navbar/app-mobile-navbar";
import ModalsWrapper from "@/components/modals/modals-wrapper";
import { AppSidebar } from "@/components/navbar/navbar";
import { PageWrapper } from "@/components/page-wrapper";
import Providers from "@/components/providers";
import { SiteLoader } from "@/components/site-loader";
import { Toaster } from "@/components/toaster";
import { UsernameChangeChecker } from "@/components/username-change-checker";
import { SkinsbackContextProvider } from "@/contexts/SkinsbackContext";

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
  title: "CSGOLD - Premium Unboxing & Trading Platform",
  description:
    "Experience the future of CS unboxing at CSGOLD. Enjoy provably fair games, instant withdrawals, and the most rewarding bonuses. Join thousands of players in our trusted community.",
  keywords:
    "CSGOLD, CSGO skins, CS2 skins, skins unboxing website, cs CSGO skins unboxing, skin unboxing platform, provably fair, instant withdrawals, trading platform, CS rewards, trusted",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://csgold.gg",
    images: [
      {
        url: "https://csgold.gg/assets/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "CSGOLD - Premium Unboxing & Trading Platform",
      },
    ],
    siteName: "CSGOLD",
    title: "CSGOLD - Premium Unboxing & Trading Platform",
    description:
      "Experience the future of CS unboxing at CSGOLD. Enjoy provably fair games, instant withdrawals, and the most rewarding bonuses. Join our trusted community today.",
  },
  twitter: {
    card: "summary_large_image",
    title: "CSGOLD - Premium Unboxing & Trading Platform",
    description:
      "Experience the future of CS unboxing at CSGOLD. Provably fair games, instant withdrawals, and the most rewarding bonuses await.",
    creator: "@CSGOLD",
    images: [
      {
        url: "https://csgold.gg/assets/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "CSGOLD - Premium Unboxing & Trading Platform",
      },
    ],
  },
  alternates: {
    canonical: "https://csgold.gg",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const CrispWithNoSSR = dynamic(() => import("../components/crisp"));

  return (
    <html lang="en">
      <Providers>
        <GoogleTagManager
          gtmId={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || ""}
        />
        <GoogleTagManager
          gtmId={process.env.NEXT_PUBLIC_ADS_MEASUREMENT_ID || ""}
        />

        <SkinsbackContextProvider>
          <body
            className={`${euclid.className} size-full  overflow-hidden bg-dark-4`}
            data-mode="dark"
          >
            <BlockedPage />
            <SiteLoader />
            <MaintenancePage />

            <div className="max-w-screen flex">
              <AppSidebar />
              <CrispWithNoSSR />
              <ModalsWrapper />
              <UsernameChangeChecker />
              <main className="relative flex size-full h-screen flex-col overflow-hidden will-change-transform">
                <Suspense
                  fallback={
                    <div className="flex size-full animate-spin items-center justify-center">
                      <Loader2 className="size-12 text-yellow-2" />
                    </div>
                  }
                >
                  <PageWrapper>{children}</PageWrapper>
                </Suspense>

                <Toaster />
              </main>
              <AppChat />
              <AppMobileNavbar />
            </div>
          </body>
        </SkinsbackContextProvider>
      </Providers>
    </html>
  );
}
