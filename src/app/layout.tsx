/* eslint-disable @typescript-eslint/ban-ts-comment */
/* eslint-disable no-console */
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
import { UserHydrator } from "@/components/user-hydrator";
import { SkinsbackContextProvider } from "@/contexts/SkinsbackContext";
import { getMeServer } from "@/features/user/server-domain";
import { getPageBySlug } from "@/lib/sanity/getPage";
import { getServerLocale } from "@/utils/locale";

const bungee = Bungee({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bungee",
});

const euclid = localFont({
  src: [
    {
      path: "../assets/fonts/Euclid-Circular-A-Light.woff2",
      weight: "300",
    },
    {
      path: "../assets/fonts/Euclid-Circular-A-Regular.woff2",
      weight: "400",
    },
    {
      path: "../assets/fonts/Euclid-Circular-A-Medium.woff2",
      weight: "500",
    },
    {
      path: "../assets/fonts/Euclid-Circular-A-SemiBold.woff2",
      weight: "600",
    },
    {
      path: "../assets/fonts/Euclid-Circular-A-Bold.woff2",
      weight: "700",
    },
  ],
  variable: "--font-euclid",
  display: "swap",
});

const defaultMetadata = {
  title: "CSGOLD - Premium Unboxing & Trading Platform",
  description:
    "Experience the future of CS unboxing at CSGOLD. Enjoy provably fair games, instant withdrawals, and the most rewarding bonuses. Join thousands of players in our trusted community.",
  keywords:
    "CSGOLD, CSGO skins, CS2 skins, skins unboxing website, cs CSGO skins unboxing, skin unboxing platform, provably fair, instant withdrawals, trading platform, CS rewards, trusted",
  image: "/opengraph/csg-opengraph.png",
};

type Props = {
  params: Promise<{ slug?: string[] }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  try {
    // Await the params
    const resolvedParams = await params;

    // Get slug from params - handle both array and single slug
    const slugArray = resolvedParams?.slug || [];
    // Normalize slug: ensure it starts with / for root, but handle other cases consistent with Sanity
    // If Sanity stores slugs as "about" (no leading slash), we might need to adjust this.
    // For now, we ensure it's a string and handle the root case.
    let slug = "/";
    if (Array.isArray(slugArray) && slugArray.length > 0) {
      slug = `/${slugArray.join("/")}`;
    } else if (typeof slugArray === 'string') {
      slug = `/${slugArray}`;
    }

    // Fetch page data from Sanity
    const page = await getPageBySlug(slug);

    // If no page found, use default metadata
    if (!page) {
      // console.warn(`⚠️ No page data found for slug: ${slug}, using defaults`);
      return {
        metadataBase: new URL("https://csgold.gg"),
        title: defaultMetadata.title,
        description: defaultMetadata.description,
        keywords: defaultMetadata.keywords,
        openGraph: {
          type: "website",
          locale: "en_US",
          url: "/",
          images: [
            {
              url: defaultMetadata.image,
              width: 1200,
              height: 630,
              alt: defaultMetadata.title,
            },
          ],
          siteName: "CSGOLD",
          title: defaultMetadata.title,
          description: defaultMetadata.description,
        },
        twitter: {
          card: "summary_large_image",
          title: defaultMetadata.title,
          description: defaultMetadata.description,
          creator: "@CSGOLD",
          images: [defaultMetadata.image],
        },
        alternates: {
          canonical: "https://csgold.gg",
        },
        robots: {
          index: true,
          follow: true,
        },
      };
    }

    // console.log("✅ Page data found:", {
    //   title: page.title,
    //   hasSeo: !!page.seo,
    //   hasOgImage: !!page.ogImage,
    // });

    // Extract metadata from Sanity with fallbacks
    const metaTitle =
      page.seo?.metaTitle || page.title || defaultMetadata.title;
    const metaDescription =
      page.seo?.metaDescription ||
      page.pageDescription?.descriptionTitle ||
      defaultMetadata.description;
    const metaKeywords = page.seo?.metaKeywords || defaultMetadata.keywords;

    // Get Open Graph image
    // @ts-ignore
    const ogImageUrl = page.ogImage?.asset?.url || defaultMetadata.image;
    const ogImageWidth =
      // @ts-ignore
      page.ogImage?.asset?.metadata?.dimensions?.width || 1200;
    const ogImageHeight =
      // @ts-ignore
      page.ogImage?.asset?.metadata?.dimensions?.height || 630;
    // @ts-ignore
    const ogImageAlt = page.ogImage?.alt || metaTitle;

    // Check if page should be indexed
    const shouldIndex = !page.seo?.noIndex;

    // Build the full metadata object
    const metadata: Metadata = {
      metadataBase: new URL("https://csgold.gg"),
      title: metaTitle,
      description: metaDescription,
      keywords: metaKeywords,

      // Robots meta tag
      robots: shouldIndex
        ? {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
          },
        }
        : {
          index: false,
          follow: false,
          googleBot: {
            index: false,
            follow: false,
          },
        },

      // Open Graph metadata
      openGraph: {
        type: "website",
        locale: "en_US",
        url: slug === "/" ? "/" : slug,
        images: [
          {
            url: ogImageUrl,
            width: ogImageWidth,
            height: ogImageHeight,
            alt: ogImageAlt,
          },
        ],
        siteName: "CSGOLD",
        title: metaTitle,
        description: metaDescription,
      },

      // Twitter Card metadata
      twitter: {
        card: "summary_large_image",
        title: metaTitle,
        description: metaDescription,
        creator: "@CSGOLD",
        images: [ogImageUrl],
      },

      // Canonical URL
      alternates: {
        canonical:
          slug === "/" ? "https://csgold.gg" : `https://csgold.gg${slug}`,
      },
    };

    // console.log("📄 Generated metadata:", {
    //   title: metaTitle,
    //   description: metaDescription.substring(0, 50) + "...",
    //   shouldIndex,
    //   ogImage: ogImageUrl,
    // });

    return metadata;
  } catch (error) {
    // console.error("❌ Error generating metadata:", error);

    // Return default metadata on error
    return {
      metadataBase: new URL("https://csgold.gg"),
      title: defaultMetadata.title,
      description: defaultMetadata.description,
      keywords: defaultMetadata.keywords,
      openGraph: {
        type: "website",
        locale: "en_US",
        url: "/",
        images: [
          {
            url: defaultMetadata.image,
            width: 1200,
            height: 630,
            alt: defaultMetadata.title,
          },
        ],
        siteName: "CSGOLD",
        title: defaultMetadata.title,
        description: defaultMetadata.description,
      },
      twitter: {
        card: "summary_large_image",
        title: defaultMetadata.title,
        description: defaultMetadata.description,
        creator: "@CSGOLD",
        images: [defaultMetadata.image],
      },
      alternates: {
        canonical: "https://csgold.gg",
      },
      robots: {
        index: true,
        follow: true,
      },
    };
  }
}

async function AppContent({ children }: { children: React.ReactNode }) {
  const user = await getMeServer().catch(() => null);
  const CrispWithNoSSR = dynamic(() => import("../components/crisp"));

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
