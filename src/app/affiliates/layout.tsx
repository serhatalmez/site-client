import PageFooter from "@/components/page-footer";
import { generateLayoutMetadata } from "@/lib/generate-metadata";
import { Suspense } from "react";

export async function generateMetadata() {
  const data = await generateLayoutMetadata("/affiliates");
  return data;
}

export default function AffiliatesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="main-padding flex w-full flex-col gap-4">
      {children}
      <Suspense>
        <PageFooter page="/affiliates" />
      </Suspense>
    </div>
  );
}
