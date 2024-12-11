import "@/app/globals.css";

import { Loader2 } from "lucide-react";
import type { Metadata } from "next";
import localFont from "next/font/local";
import React, { Suspense } from "react";

import { AppChat } from "@/components/app-chat";
import { AppSidebar } from "@/components/app-sidebar";
import { Header } from "@/components/header";
import { ChatRulesModal } from "@/components/modals/chat-rules-modal";
import { ChatTipModal } from "@/components/modals/chat-tip";
import { KYCInfo } from "@/components/modals/kyc-info";
import { Visitor } from "@/components/modals/kyc-visitor";
import { Vault } from "@/components/modals/vault";
import Providers from "@/components/providers";
import { SiteLoader } from "@/components/site-loader";
import { Toaster } from "@/components/toaster";
import { ChatContextProvider } from "@/contexts/ChatContext/ChatContext";
import { LeaderboardContextProvider } from "@/contexts/LeaderBoardContext";
import { NotificationContextProvider } from "@/contexts/NotificationContext/NotificationContext";
import { ProfileContextProvider } from "@/contexts/ProfileContext";
import { RainContextProvider } from "@/contexts/RainContext/RainContext";
import { RewardContextProvider } from "@/contexts/RewardsContext/RewardsContext";
import { SkinsbackContextProvider } from "@/contexts/SkinsbackContext";
import { VaultContextProvider } from "@/contexts/VaultContext/VaultContext";
import { WalletContextProvider } from "@/contexts/WalletContext/WalletContext";

import { PageWrapper } from "@/components/page-wrapper";
import Footer from "@/components/footer";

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
});

export const metadata: Metadata = {
  title: {
    template: "%s | CSGOLD",
    default: "CSGOLD",
  },
  description: "The most rewarding and transparent skins site.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://csgold.gg",
    siteName: "CSGOLD",
    title: "CSGOLD",
    description: "The most rewarding and transparent skins site.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <Providers>
        <SkinsbackContextProvider>
          <NotificationContextProvider>
            <RewardContextProvider>
              <WalletContextProvider>
                <VaultContextProvider>
                  <LeaderboardContextProvider>
                    <ProfileContextProvider>
                      <body
                        className={`${aeonik.className} size-full overflow-hidden bg-dark-main`}
                        data-mode="dark"
                      >
                        <SiteLoader />
                        <div className="max-w-screen flex">
                          <Vault />
                          <AppSidebar />
                          <Visitor />

                          <main className="relative flex size-full min-h-screen flex-col overflow-x-hidden">
                            <div className="absolute top-0 z-50 flex w-full justify-center border-b border-gray-secondary bg-gray-main">
                              <KYCInfo />
                              <Header />
                            </div>
                            <div className="hide-scrollbar scroll-fix mt-[60px] w-full overflow-y-auto overflow-x-hidden">
                              <div className="flex w-full flex-col items-center">
                                <Suspense
                                  fallback={
                                    <div className="app-h flex size-full animate-spin items-center justify-center">
                                      <Loader2 className="size-12 text-primary" />
                                    </div>
                                  }
                                >
                                  <PageWrapper>{children}</PageWrapper>
                                </Suspense>
                                <Footer />
                              </div>
                            </div>
                            <Toaster />
                          </main>
                          <ChatContextProvider>
                            <RainContextProvider>
                              <ChatRulesModal />
                              <ChatTipModal />
                              <AppChat />
                            </RainContextProvider>
                          </ChatContextProvider>
                        </div>
                      </body>
                    </ProfileContextProvider>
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
