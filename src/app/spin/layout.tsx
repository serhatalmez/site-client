import PageFooter from "@/components/page-footer";
import { generateLayoutMetadata } from "@/lib/generate-layout";
import { Suspense } from "react";

export async function generateMetadata() {
  const data = await generateLayoutMetadata("/spin");

  return data;
}

export default function SpinLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 main-padding w-full">
      {children}
      <Suspense>
        <PageFooter page="/spin" />
      </Suspense>
    </div>
  );
}
