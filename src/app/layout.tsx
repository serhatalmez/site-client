import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import { Header } from "@/components/Header";

import "@/styles/_base.scss";

import { Sidebar } from "@/components/Sidebar";
import { AppContextProvider } from "@/contexts/AppContext";
import { Modals } from "@/components/Modals";
import { SiteLoader } from "@/components/SiteLoader/";
import { ModalContextProvider } from "@/contexts/ModalContext/ModalContext";

const montserrat = Montserrat({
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
      <AppContextProvider fontFamily={montserrat.style.fontFamily}>
        <ModalContextProvider>
          <body className={montserrat.variable}>
            <div className="layout-container">
              <SiteLoader />
              <Modals />
              <Sidebar />
              <Header />
            </div>

            <div className="router-content">{children}</div>
          </body>
        </ModalContextProvider>
      </AppContextProvider>
    </html>
  );
}
