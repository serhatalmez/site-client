import PageFooter from "@/components/page-footer";
import { generateLayoutMetadata } from "@/lib/generate-metadata";

import { Suspense } from "react";

export async function generateMetadata() {
  const data = await generateLayoutMetadata("/");

  return data;
}

export default function Home() {
  return <div className="main-padding flex w-full flex-col gap-4"></div>;
}
