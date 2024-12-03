import "@/app/globals.css";

import type { Metadata } from "next";
import localFont from "next/font/local";
import { Suspense } from "react";

import { AppChat } from "@/components/app-chat/app-chat";
import { AppSidebar } from "@/components/app-sidebar";
import { Header } from "@/components/Header";
import { ChatRulesModal } from "@/components/Modals/Chat/ChatRulesModal";
import { ChatTipModal } from "@/components/Modals/Chat/ChatTip";
import { KYCInfo } from "@/components/Modals/KYC/KYCInfo";
import { Visitor } from "@/components/Modals/KYC/Visitor";
import { Vault } from "@/components/Modals/Vault/Vault";
import { RestrictionPage } from "@/components/RestrictionPage";
import { SiteLoader } from "@/components/SiteLoader/";
import { Toaster } from "@/components/Toaster";
import { AppContextProvider } from "@/contexts/AppContext";
import { ChatContextProvider } from "@/contexts/ChatContext/ChatContext";
import { LeaderboardContextProvider } from "@/contexts/LeaderBoardContext";
import { ModalContextProvider } from "@/contexts/ModalContext/ModalContext";
import { NotificationContextProvider } from "@/contexts/NotificationContext/NotificationContext";
import { ProfileContextProvider } from "@/contexts/ProfileContext";
import { RainContextProvider } from "@/contexts/RainContext/RainContext";
import { RewardContextProvider } from "@/contexts/RewardsContext/RewardsContext";
import { SkinsbackContextProvider } from "@/contexts/SkinsbackContext";
import { SocketContextProvider } from "@/contexts/SocketContext";
import { VaultContextProvider } from "@/contexts/VaultContext/VaultContext";
import { WalletContextProvider } from "@/contexts/WalletContext/WalletContext";

import Footer from "./footer/page";
import { PageWrapper } from "./pageWrapper";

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
  title: "CSGOLD",
  description: "The most rewarding and transparent skins site",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <SocketContextProvider>
        <AppContextProvider fontFamily={aeonik.style.fontFamily}>
          <SkinsbackContextProvider>
            <NotificationContextProvider>
              <RewardContextProvider>
                <WalletContextProvider>
                  <VaultContextProvider>
                    <ModalContextProvider>
                      <LeaderboardContextProvider>
                        <ProfileContextProvider>
                          <body
                            className={`${aeonik.className} size-full overflow-hidden bg-dark-main`}
                            data-mode="dark"
                          >
                            <RestrictionPage />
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
                                    <Suspense fallback={<div>Loading...</div>}>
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
                                  <ChatTipModal />
                                  <AppChat />
                                </RainContextProvider>
                              </ChatContextProvider>
                            </div>
                          </body>
                        </ProfileContextProvider>
                      </LeaderboardContextProvider>
                    </ModalContextProvider>
                  </VaultContextProvider>
                </WalletContextProvider>
              </RewardContextProvider>
            </NotificationContextProvider>
          </SkinsbackContextProvider>
        </AppContextProvider>
      </SocketContextProvider>
    </html>
  );
}
