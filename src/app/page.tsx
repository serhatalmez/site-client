import { Suspense } from "react";
import LandingPage from "./landing/components/landing-page";
import PageFooter from "@/components/page-footer";
import { generateLayoutMetadata } from "@/lib/generate-layout";

export async function generateMetadata() {
  const data = await generateLayoutMetadata("/");

  return data;
}

export default function Home() {
  return (
    <div className="flex flex-col gap-4 main-padding w-full">
      <LandingPage />
      <Suspense>
        <PageFooter page="/" />
      </Suspense>
    </div>
  );
}
