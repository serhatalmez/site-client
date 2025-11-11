import type { Metadata } from "next";

import { BlogServer } from "@/components/blog/blog-server";

export const metadata: Metadata = {
  title: "CSGold Blog - Gaming News, Updates & Insights",
  description:
    "Stay updated with the latest gaming news, CS:GO insights, betting tips, and platform updates from CSGold. Discover strategies, market trends, and community highlights.",
  keywords:
    "CS:GO, gaming blog, esports news, betting tips, skin trading, CSGold updates, gaming insights",
  openGraph: {
    title: "CSGold Blog - Gaming News & Insights",
    description:
      "Stay updated with the latest gaming news, CS:GO insights, and platform updates from CSGold.",
    type: "website",
    url: "/blog",
    images: [
      {
        url: "/assets/blog-og-image.jpg",
        width: 1200,
        height: 630,
        alt: "CSGold Blog",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CSGold Blog - Gaming News & Insights",
    description:
      "Stay updated with the latest gaming news, CS:GO insights, and platform updates from CSGold.",
    images: ["/assets/blog-og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function BlogPage() {
  return (
    <div className="main-padding">
      <h1 className="mb-6 text-2xl font-bold text-light-1">Blog</h1>
      <BlogServer />
    </div>
  );
}
