import PageFooter from "@/components/page-footer";
import { generateLayoutMetadata } from "@/lib/generate-layout";
import { getSiteTheme } from "@/utils/get-theme";
import { Suspense } from "react";
import LandingPage from "./landing/page";
import Marketplace from "./marketplace/page";

export async function generateMetadata() {
  const data = await generateLayoutMetadata("/");

  return data;
}

export default function Home() {
  const currentTheme = getSiteTheme();

  return (
    <div className="flex flex-col gap-4 main-padding w-full">
      {currentTheme.homeRoute === "landing" && <LandingPage />}
      {currentTheme.homeRoute === "marketplace" && (<Marketplace />)}
      <Suspense>
        <PageFooter page="/" />
      </Suspense>
    </div>
  );
}
