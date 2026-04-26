import PageFooter from "@/components/page-footer";
import { generateLayoutMetadata } from "@/lib/generate-metadata";

import { Suspense } from "react";

export async function generateMetadata() {
  const data = await generateLayoutMetadata("/");

  return data;
}

export default function Home() {
  return (
    <div className="main-padding flex w-full flex-col gap-4">
      <div className="flex items-center h-[60vh] justify-center text-3xl mt-12 z-999 text-light-1 font-bungee">
        Maintenance Mode
      </div>
    </div>
  );
}
