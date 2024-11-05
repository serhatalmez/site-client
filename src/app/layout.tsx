import "@/app/globals.css";

import type { Metadata } from "next";
import { Instrument_Sans } from "next/font/google";

import IntercomWrapper from "@/app/intercomWrapper/intercomWrapper";
import { AppSidebar } from "@/components/app-sidebar";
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

const onest = Instrument_Sans({
  weight: ["400", "500", "600", "700"],
  variable: "--font-family",
  subsets: ["latin-ext"],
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
        <AppContextProvider fontFamily={onest.style.fontFamily}>
          <SkinsbackContextProvider>
            <RewardContextProvider>
              <WalletContextProvider>
                <ModalContextProvider>
                  <body
                    className={`${onest.className} size-full bg-dark-main`}
                    data-mode="dark"
                  >
                    <RestrictionPage />
                    <Toaster />
                    <SiteLoader />
                    <SidebarProvider>
                      <AppSidebar />
                      <main className="relative min-h-screen w-full overflow-auto">
                        <div className="sticky top-0 z-50">
                          <Header />
                        </div>
                        <div className="min-h-[calc(100vh-65px)] overflow-auto">
                          {children}
                        </div>

                        <Footer />
                      </main>
                      <IntercomWrapper />
                    </SidebarProvider>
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
