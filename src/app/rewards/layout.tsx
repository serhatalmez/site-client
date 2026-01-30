import PageFooter from "@/components/page-footer";
import { generateLayoutMetadata } from "@/lib/generate-layout";
import { Suspense } from "react";

export async function generateMetadata() {
  const data = await generateLayoutMetadata("/rewards");

  return data;
}

export default function RewardsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 main-padding !pt-0 w-full">
      {children}
      <Suspense>
        <PageFooter page="/rewards" />
      </Suspense>
    </div>
  );
}
