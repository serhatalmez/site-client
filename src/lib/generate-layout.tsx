import { Metadata } from "next";
import { getPageBySlug } from "./sanity/getPage";
import { getSiteConfig } from "./site-config";

const siteConfig = getSiteConfig();

const generateLayoutMetadata = async (page: string): Promise<Metadata> => {
  // const data = await getPageBySlug(page);
  // // const data = {};

  // return {
  //   metadataBase: new URL(siteConfig.url),
  //   title:
  //     data?.title || `${siteConfig.siteName} — Play CS2 (CS:GO) Cases, Spin`,
  //   description: data?.seo?.metaDescription || siteConfig.description,
  //   keywords: data?.seo?.metaKeywords || [
  //     "cs2",
  //     "cases",
  //     "skins",
  //     siteConfig.brandName.toLowerCase(),
  //     "gaming",
  //     "csgo",
  //   ],
  //   openGraph: {
  //     type: "website",
  //     locale: "en_US",
  //     url: `${siteConfig.url}/`,
  //     images: [
  //       {
  //         url: data?.ogImage || siteConfig.ogImage,
  //         width: 1200,
  //         height: 630,
  //         alt: `${siteConfig.siteName} - Play CS2 (CS:GO) Cases and Spin`,
  //       },
  //     ],
  //     siteName: siteConfig.siteName,
  //     title:
  //       data?.title || `${siteConfig.siteName} — Play CS2 (CS:GO) Cases, Spin`,
  //     description: data?.seo?.metaDescription || siteConfig.description,
  //   },
  //   twitter: {
  //     card: "summary_large_image",
  //     title:
  //       data?.title || `${siteConfig.siteName} — Play CS2 (CS:GO) Cases, Spin`,
  //     description: data?.seo?.metaDescription || siteConfig.description,
  //     creator: "@csgoldbet",
  //     images: [data?.ogImage || siteConfig.ogImage],
  //   },
  //   alternates: {
  //     canonical: siteConfig.url,
  //   },
  //   robots: {
  //     index: true,
  //     follow: true,
  //   },
  // };
  return {};
};

export { generateLayoutMetadata };
