import "@/app/globals.css";

import { Loader2 } from "lucide-react";
import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { Bebas_Neue } from "next/font/google";
import localFont from "next/font/local";
import React, { Suspense } from "react";

import { AppChat } from "@/components/app-chat";
import { AppSidebar } from "@/components/app-sidebar";
import { MaintenancePage } from "@/components/maintenance";
import { ChatTipModal } from "@/components/modals/chat-tip";
import { Visitor } from "@/components/modals/kyc-visitor";
import RainTip from "@/components/modals/rain-tip";
import { Vault } from "@/components/modals/vault";
import { PageWrapper } from "@/components/page-wrapper";
import Providers from "@/components/providers";
import { SiteLoader } from "@/components/site-loader";
import { Toaster } from "@/components/toaster";
import { ChatContextProvider } from "@/contexts/ChatContext/ChatContext";
import { LeaderboardContextProvider } from "@/contexts/LeaderBoardContext";
import { NotificationContextProvider } from "@/contexts/NotificationContext/NotificationContext";
import { RainContextProvider } from "@/contexts/RainContext/RainContext";
import { RewardContextProvider } from "@/contexts/RewardsContext/RewardsContext";
import { SkinsbackContextProvider } from "@/contexts/SkinsbackContext";
import { VaultContextProvider } from "@/contexts/VaultContext/VaultContext";
import { WalletContextProvider } from "@/contexts/WalletContext/WalletContext";

const aeonik = localFont({
  src: [
    {
      path: "../assets/fonts/Aeonik-Light.otf",
      weight: "300",
    },
    {
      path: "../assets/fonts/Aeonik-Regular.otf",
      weight: "400",
    },
    {
      path: "../assets/fonts/Aeonik-Medium.otf",
      weight: "500",
    },
    {
      path: "../assets/fonts/Aeonik-SemiBold.otf",
      weight: "600",
    },
    {
      path: "../assets/fonts/Aeonik-Bold.otf",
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
  title: {
    template: "%s | CSGOLD",
    default: "CSGOLD - Premium Gaming & Trading Platform",
  },
  description:
    "Experience the future of CS gaming at CSGOLD. Enjoy provably fair games, instant withdrawals, and the most rewarding bonuses. Join thousands of players in our trusted gaming community.",
  keywords:
    "CSGOLD, CS skins, gaming platform, provably fair, instant withdrawals, trading platform, CS rewards, trusted gaming",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://csgold.gg",
    siteName: "CSGOLD",
    title: "CSGOLD - Premium Gaming & Trading Platform",
    description:
      "Experience the future of CS gaming at CSGOLD. Enjoy provably fair games, instant withdrawals, and the most rewarding bonuses. Join our trusted gaming community today.",
  },
  twitter: {
    card: "summary_large_image",
    title: "CSGOLD - Premium Gaming & Trading Platform",
    description:
      "Experience the future of CS gaming at CSGOLD. Provably fair games, instant withdrawals, and the most rewarding bonuses await.",
    creator: "@CSGOLD",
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
      <head>
        {process.env.DEBUG_SCAN === "true" && (
          <script
            src="https://unpkg.com/react-scan/dist/auto.global.js"
            async
          />
        )}
      </head>
      <Providers>
        <SkinsbackContextProvider>
          <NotificationContextProvider>
            <RewardContextProvider>
              <WalletContextProvider>
                <VaultContextProvider>
                  <LeaderboardContextProvider>
                    <body
                      className={`${aeonik.className} ${bebasNeue.variable}  size-full  overflow-hidden bg-dark-main tracking-wide`}
                      data-mode="dark"
                    >
                      <SiteLoader />
                      <MaintenancePage />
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
                        <ChatContextProvider>
                          <RainContextProvider>
                            <ChatTipModal />
                            <RainTip />
                            <AppChat />
                          </RainContextProvider>
                        </ChatContextProvider>
                      </div>
                    </body>
                  </LeaderboardContextProvider>
                </VaultContextProvider>
              </WalletContextProvider>
            </RewardContextProvider>
          </NotificationContextProvider>
        </SkinsbackContextProvider>
      </Providers>
    </html>
  );
}
