import { Metadata } from "next";
import { getPageBySlug } from "./sanity/getPage";

const generateLayoutMetadata = async (page: string): Promise<Metadata> => {
  const data = await getPageBySlug(page);

  return {
    metadataBase: new URL("https://csgold.gg"),
    title: data?.title || "CSGOLD.gg — Play CS2 (CS:GO) Cases, Spin",
    description:
      data?.seo?.metaDescription ||
      "CSGOLD.gg is the ultimate destination for CS2 case opening and spinning. Experience the thrill of opening cases and winning amazing skins.",
    keywords: data?.seo?.metaKeywords || [
      "cs2",
      "cases",
      "skins",
      "csgold",
      "gaming",
      "csgo",
    ],
    openGraph: {
      type: "website",
      locale: "en_US",
      url: "https://csgold.gg/",
      images: [
        {
          url: data?.ogImage || "https://csgold.gg/og-image.jpg",
          width: 1200,
          height: 630,
          alt: "CSGOLD.gg - Play CS2 (CS:GO) Cases and Spin",
        },
      ],
      siteName: "CSGOLD.gg",
      title: data?.title || "CSGOLD.gg — Play CS2 (CS:GO) Cases, Spin",
      description:
        data?.seo?.metaDescription ||
        "CSGOLD.gg is the ultimate destination for CS2 case opening and spinning. Experience the thrill of opening cases and winning amazing skins.",
    },
    twitter: {
      card: "summary_large_image",
      title: data?.title || "CSGOLD.gg — Play CS2 (CS:GO) Cases, Spin",
      description:
        data?.seo?.metaDescription ||
        "CSGOLD.gg is the ultimate destination for CS2 case opening and spinning. Experience the thrill of opening cases and winning amazing skins.",
      creator: "@csgoldbet",
      images: [data?.ogImage || "https://csgold.gg/og-image.jpg"],
    },
    alternates: {
      canonical: "https://csgold.gg",
    },
    robots: {
      index: true,
      follow: true,
    },
  };
};

export { generateLayoutMetadata };
