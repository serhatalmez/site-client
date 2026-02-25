import { Suspense } from "react";
import PageFooter from "@/components/page-footer";
import { generateLayoutMetadata } from "@/lib/generate-metadata";
import { BattlesClient } from "./components/battles-client";

export async function generateMetadata() {
  const data = await generateLayoutMetadata("/cs2-case-battles");

  return data;
}

export default function Home() {
  return (
    <div className="main-padding flex w-full flex-col gap-4">
      <BattlesClient />
      <Suspense>
        <PageFooter page="/cs2-case-battles" />
      </Suspense>
    </div>
  );
}
