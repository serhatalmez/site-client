import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import { Header } from "@/components/Header";

import "@/styles/_base.scss";

import { Sidebar } from "@/components/Sidebar";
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
const montserrat = Montserrat({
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
        <AppContextProvider fontFamily={montserrat.style.fontFamily}>
          <AdminContextProvider>
            <SkinsbackContextProvider>
              <RewardContextProvider>
                <WalletContextProvider>
                  <ModalContextProvider>
                    <body className={montserrat.variable}>
                      <RestrictionPage />
                      <Toaster />
                      <Modals />
                      <div className="layout-container">
                        <SiteLoader />
                        <Sidebar />
                        <Header />
                      </div>
                      <div className="router-content">
                        {children}
                        <div className="layout-footer">
                          <Footer />
                        </div>
                      </div>
                      <IntercomWrapper />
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
