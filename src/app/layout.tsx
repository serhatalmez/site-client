import "@/app/globals.css";

import type { Metadata } from "next";
import localFont from "next/font/local";

import { AppSidebar } from "@/components/app-sidebar";
import { AppChat } from "@/components/AppChat/app-chat";
import { Header } from "@/components/Header";
import { RestrictionPage } from "@/components/RestrictionPage";
import { SiteLoader } from "@/components/SiteLoader/";
import { Toaster } from "@/components/Toaster";
import { SidebarProvider } from "@/components/ui/sidebar";
import { AppContextProvider } from "@/contexts/AppContext";
import { ModalContextProvider } from "@/contexts/ModalContext/ModalContext";
import { RewardContextProvider } from "@/contexts/RewardsContext/RewardsContext";
import { SkinsbackContextProvider } from "@/contexts/SkinsbackContext";
import { SocketContextProvider } from "@/contexts/SocketContext";
import { WalletContextProvider } from "@/contexts/WalletContext/WalletContext";

import Footer from "./footer/page";

const aeonik = localFont({
  src: [
    {
      path: "../assets/fonts/AeonikTRIAL-Light.otf",
      weight: "300",
    },
    {
      path: "../assets/fonts/AeonikTRIAL-Regular.otf",
      weight: "400",
    },
    {
      path: "../assets/fonts/AeonikTRIAL-Bold.otf",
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
                    className={`${aeonik.className} size-full bg-dark-main`}
                    data-mode="dark"
                  >
                    <RestrictionPage />
                    <Toaster />
                    <SiteLoader />
                    <div className="relative flex min-h-screen w-full">
                      <SidebarProvider>
                        <AppSidebar />
                        <main className="relative min-h-screen w-full overflow-auto">
                          <div className="sticky top-0 z-50 w-full">
                            <Header />
                          </div>
                          <div className="w-fuill min-h-[calc(100vh-80px)] overflow-auto">
                            {children}
                          </div>
                          <Footer />
                        </main>
                        {/* <IntercomWrapper /> */}
                        <AppChat />
                      </SidebarProvider>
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
