import "@/app/globals.css";

import { GoogleAnalytics } from "@next/third-parties/google";
import { Loader2 } from "lucide-react";
import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { Bebas_Neue } from "next/font/google";
import localFont from "next/font/local";
import React, { Suspense } from "react";

import { BlockedPage } from "@/components/blocked";
import { AppChat } from "@/components/chat/app-chat";
import { MaintenancePage } from "@/components/maintenance";
import { Cashier } from "@/components/modals/cashier";
import { ChatTipModal } from "@/components/modals/chat-tip";
import { Crypto } from "@/components/modals/crypto";
import { KYC } from "@/components/modals/kyc";
import { KYCInfo } from "@/components/modals/kyc-info";
import { Visitor } from "@/components/modals/kyc-visitor";
import RainTip from "@/components/modals/rain-tip";
import { Vault } from "@/components/modals/vault";
import { AppSidebar } from "@/components/navbar/navbar";
import { PageWrapper } from "@/components/page-wrapper";
import Providers from "@/components/providers";
import { SiteLoader } from "@/components/site-loader";
import { Toaster } from "@/components/toaster";
import { NotificationContextProvider } from "@/contexts/NotificationContext/NotificationContext";
// import { RainContextProvider } from "@/contexts/RainContext/RainContext";
import { RewardContextProvider } from "@/contexts/RewardsContext/RewardsContext";
import { SkinsbackContextProvider } from "@/contexts/SkinsbackContext";

const aeonik = localFont({
  src: [
    {
      path: "../assets/fonts/Aeonik-Light.woff2",
      weight: "300",
    },
    {
      path: "../assets/fonts/Aeonik-Regular.woff2",
      weight: "400",
    },
    {
      path: "../assets/fonts/Aeonik-Medium.woff2",
      weight: "500",
    },
    {
      path: "../assets/fonts/Aeonik-SemiBold.woff2",
      weight: "600",
    },
    {
      path: "../assets/fonts/Aeonik-Bold.woff2",
      weight: "700",
    },
  ],
  variable: "--font-aeonik",
  display: "swap",
});

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-bebas-neue",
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
      {/* <head>
        {process.env.DEBUG_SCAN === "true" && (
          <script
            src="https://unpkg.com/react-scan/dist/auto.global.js"
            async
          />
        )}
      </head> */}
      <Providers>
        <GoogleAnalytics
          gaId={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || ""}
        />

        <SkinsbackContextProvider>
          <NotificationContextProvider>
            <RewardContextProvider>
              {/* <WalletContextProvider> */}
              <body
                className={`${aeonik.className} ${bebasNeue.variable}  size-full  overflow-hidden bg-dark-main tracking-wide`}
                data-mode="dark"
              >
                <KYCInfo />

                <BlockedPage />
                <SiteLoader />
                <MaintenancePage />
                <Cashier />
                <Crypto />
                <KYC />

                <div className="max-w-screen flex">
                  <Vault />
                  <AppSidebar />
                  <Visitor />
                  <CrispWithNoSSR />


                  <main className="relative flex size-full h-screen flex-col overflow-hidden">
                    <Suspense
                      fallback={
                        <div className="flex size-full animate-spin items-center justify-center">
                          <Loader2 className="size-12 text-gold-main" />
                        </div>
                      }
                    >
                      <PageWrapper>{children}</PageWrapper>
                    </Suspense>

                    <Toaster />
                  </main>
                  <ChatTipModal />
                  <RainTip />
                  <AppChat />
                </div>
              </body>
              {/* </WalletContextProvider> */}
            </RewardContextProvider>
          </NotificationContextProvider>
        </SkinsbackContextProvider>
      </Providers>
    </html>
  );
}
