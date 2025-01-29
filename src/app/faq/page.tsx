import type { Metadata } from "next";

import FAQClient from "./components/faq-client";

export const metadata: Metadata = {
  title: "FAQ | All Your Questions Answered | CSGOLD",
  description:
    "Find answers to all your questions about CSGOLD. From how to play to tips on maximizing your wins, our FAQ covers everything you need to know.",
  keywords:
    "CSGOLD FAQ, frequently asked questions, CSGO gambling questions, how to use CSGOLD, CSGOLD support, CSGOLD help",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://csgold.gg/faq",
    siteName: "CSGOLD",
    title: "FAQ - All Your Questions Answered | CSGOLD",
    description:
      "Explore our comprehensive FAQ for all the information you need on CSGOLD. Learn how to play, manage your account, and more. Get your answers here!",
  },
  twitter: {
    card: "summary_large_image",
    title: "FAQ - All Your Questions Answered | CSGOLD",
    description:
      "Get all your questions answered with the CSGOLD FAQ. Whether you're new or a pro, find out how to make the most of your gaming experience!",
  },
  alternates: {
    canonical: "https://csgold.gg/faq",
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

export default function FAQ() {
  return <FAQClient />;
}
