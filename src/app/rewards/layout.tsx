import PageFooter from "@/components/page-footer";
import { generateLayoutMetadata } from "@/lib/generate-metadata";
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
    <div className="main-padding flex w-full flex-col gap-4 pt-0!">
      {children}
      <Suspense>
        <PageFooter page="/rewards" />
      </Suspense>
    </div>
  );
}
