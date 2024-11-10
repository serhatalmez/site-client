import "@/app/globals.css";

import type { Metadata } from "next";
import localFont from "next/font/local";

import { AppSidebar } from "@/components/app-sidebar";
import { AppChat } from "@/components/AppChat/app-chat";
import { Header } from "@/components/Header";
import { RestrictionPage } from "@/components/RestrictionPage";
import { SiteLoader } from "@/components/SiteLoader/";
import { Toaster } from "@/components/Toaster";
import { AppContextProvider } from "@/contexts/AppContext";
import { ChatContextProvider } from "@/contexts/ChatContext/ChatContext";
import { ModalContextProvider } from "@/contexts/ModalContext/ModalContext";
import { RainContextProvider } from "@/contexts/RainContext/RainContext";
import { RewardContextProvider } from "@/contexts/RewardsContext/RewardsContext";
import { SkinsbackContextProvider } from "@/contexts/SkinsbackContext";
import { SocketContextProvider } from "@/contexts/SocketContext";
import { WalletContextProvider } from "@/contexts/WalletContext/WalletContext";

import Footer from "./footer/page";
import { Suspense } from "react";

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
            <RewardContextProvider>
              <WalletContextProvider>
                <ModalContextProvider>
                  <body
                    className={`${aeonik.className} size-full overflow-hidden bg-dark-main`}
                    data-mode="dark"
                  >
                    <RestrictionPage />
                    <Toaster />
                    <SiteLoader />
                    <div className="relative flex size-full min-h-screen">
                      <AppSidebar />

                      <main className="size-full min-h-screen">
                        <div className="sticky top-0 z-50">
                          <Header />
                        </div>
                        <div className="h-screen w-full overflow-auto">
                          <div className="min-h-[calc(100vh)]">
                            <Suspense fallback={<div>Loading...</div>}>
                              {children}
                            </Suspense>
                          </div>
                          <Footer />
                        </div>
                      </main>
                      {/* <IntercomWrapper /> */}
                      <ChatContextProvider>
                        <RainContextProvider>
                          <AppChat />
                        </RainContextProvider>
                      </ChatContextProvider>
                    </div>
                  </body>
                </ModalContextProvider>
              </WalletContextProvider>
            </RewardContextProvider>
          </SkinsbackContextProvider>
        </AppContextProvider>
      </SocketContextProvider>
    </html>
  );
}
