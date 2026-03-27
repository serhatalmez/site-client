import { default as Landing } from "@/app/landing/components/landing-page";
import PageFooter from "@/components/page-footer";
import { generateLayoutMetadata } from "@/lib/generate-metadata";

import { settings } from "@/utils/settings";
import { Suspense } from "react";
import LandingPage from "./landing/page";
import Marketplace from "./marketplace/page";

export async function generateMetadata() {
  const data = await generateLayoutMetadata("/");

  return data;
}

export default function Home() {
  return null;
}
