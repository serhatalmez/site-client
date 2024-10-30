import type { Metadata } from "next";
import { Onest } from "next/font/google";
import { Header } from "@/components/Header";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";

import "@/styles/_base.scss";
import "@/app/globals.css";

import { AppSidebar } from "@/components/app-sidebar";
import { AppContextProvider } from "@/contexts/AppContext";
import { Modals } from "@/components/Modals";
import { SiteLoader } from "@/components/SiteLoader/";
import { ModalContextProvider } from "@/contexts/ModalContext/ModalContext";
import { SocketContextProvider } from "@/contexts/SocketContext";
import { Toaster } from "@/components/Toaster";
import IntercomWrapper from "@/app/intercomWrapper/intercomWrapper";
import { RestrictionPage } from "@/components/RestrictionPage";
import { WalletContextProvider } from "@/contexts/WalletContext/WalletContext";
import { AdminContextProvider } from "@/contexts/AdminPanelContext";
import { SkinsbackContextProvider } from "@/contexts/SkinsbackContext";
import Footer from "./footer/page";

import { RewardContextProvider } from "@/contexts/RewardsContext/RewardsContext";

const onest = Onest({
  weight: ["400", "500", "600", "700", "800", "900"],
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
          <AdminContextProvider>
            <SkinsbackContextProvider>
              <RewardContextProvider>
                <WalletContextProvider>
                  <ModalContextProvider>
                    <body
                      className={`${onest.className} w-full h-full bg-dark-main`}
                      data-mode="dark"
                    >
                      <RestrictionPage />
                      <Toaster />
                      <Modals />
                      <SiteLoader />
                      <SidebarProvider>
                        <AppSidebar />
                        <div className="relative w-full min-h-screen overflow-auto">
                          <div className="sticky top-0 z-50">
                            <Header />
                          </div>
                          <div className="h-[calc(100vh-80)] overflow-auto">
                            {children}
                          </div>
                          <div className="flex justify-center items-center py-8 px-24 bg-dark-secondary">
                            <SidebarTrigger />

                            <Footer />
                          </div>
                        </div>
                        <IntercomWrapper />
                      </SidebarProvider>
                    </body>
                  </ModalContextProvider>
                </WalletContextProvider>
              </RewardContextProvider>
            </SkinsbackContextProvider>
          </AdminContextProvider>
        </AppContextProvider>
      </SocketContextProvider>
    </html>
  );
}
