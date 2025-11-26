import "./globals.css";

import { GoogleTagManager } from "@next/third-parties/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { Bungee } from "next/font/google";
import localFont from "next/font/local";
import { Suspense } from "react";

import { BlockedPage } from "@/components/blocked";
import { AppChat } from "@/components/chat/app-chat";
import { AppSidebar } from "@/components/main-sidebar/main-sidebar";
import { AppMobileNavbar } from "@/components/mobile-navbar/app-mobile-navbar";
import ModalsWrapper from "@/components/modals/modals-wrapper";
import { NotVerified } from "@/components/not-verified";
import { PageWrapper } from "@/components/page-wrapper";
import Providers from "@/components/providers";
import { SiteLoader } from "@/components/site-loader";
import { Toaster } from "@/components/toaster";
import { SkinsbackContextProvider } from "@/contexts/SkinsbackContext";
import { getServerLocale } from "@/utils/locale";
import { getMeServer } from "@/features/user/server-domain";
import { UserHydrator } from "@/components/user-hydrator";

async function AppContent({ children }: { children: React.ReactNode }) {
  const user = await getMeServer().catch(() => null);
  const CrispWithNoSSR = dynamic(() => import("../../components/crisp"));

  return (
    <>
      <UserHydrator user={user} />
      <CrispWithNoSSR />

      <div className="max-w-screen relative z-10 flex min-h-screen">
        <AppSidebar />

        <Suspense fallback={null}>
          <ModalsWrapper />
        </Suspense>
        <Toaster />
        <main className="relative flex min-w-0 flex-1 flex-col">
          <PageWrapper user={user}>{children}</PageWrapper>
        </main>

        <AppChat />

        <AppMobileNavbar />
      </div>
    </>
  );
}

const bungee = Bungee({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bungee",
});

const euclid = localFont({
  src: [
    {
      path: "../../assets/fonts/Euclid-Circular-A-Light.woff2",
      weight: "300",
    },
    {
      path: "../../assets/fonts/Euclid-Circular-A-Regular.woff2",
      weight: "400",
    },
    {
      path: "../../assets/fonts/Euclid-Circular-A-Medium.woff2",
      weight: "500",
    },
    {
      path: "../../assets/fonts/Euclid-Circular-A-SemiBold.woff2",
      weight: "600",
    },
    {
      path: "../../assets/fonts/Euclid-Circular-A-Bold.woff2",
      weight: "700",
    },
  ],
  variable: "--font-euclid",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://csgold.gg"),
  title: "CSGOLD - Premium Unboxing & Trading Platform",
  description:
    "Experience the future of CS unboxing at CSGOLD. Enjoy provably fair games, instant withdrawals, and the most rewarding bonuses. Join thousands of players in our trusted community.",
  keywords:
    "CSGOLD, CSGO skins, CS2 skins, skins unboxing website, cs CSGO skins unboxing, skin unboxing platform, provably fair, instant withdrawals, trading platform, CS rewards, trusted",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    images: [
      {
        url: "/opengraph/csg-opengraph.png",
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
        url: "/opengraph/csg-opengraph.png",
        width: 1500,
        height: 500,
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

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = await getServerLocale();

  return (
    <html lang={locale}>
      <head>
        {/* <script src="https://unpkg.com/react-scan/dist/auto.global.js" /> */}
        {/* rest of your scripts go under */}
      </head>
      <body
        className={`${euclid.className} ${bungee.variable} relative min-h-screen bg-dark-4`}
        data-mode="dark"
        suppressHydrationWarning
      >
        <Providers locale={locale}>
          <GoogleTagManager
            gtmId={process.env.NEXT_PUBLIC_GTM_ID || "GTM-56NNL4NG"}
          />
          <SpeedInsights />
          <SkinsbackContextProvider>
            {/* <WDYRWrapper> */}
            <BlockedPage />
            <NotVerified />

            <Suspense fallback={<SiteLoader />}>
              <AppContent>{children}</AppContent>
            </Suspense>
            {/* </WDYRWrapper> */}
          </SkinsbackContextProvider>
        </Providers>
      </body>
    </html>
  );
}
