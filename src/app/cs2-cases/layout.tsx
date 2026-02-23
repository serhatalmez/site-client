import PageFooter from "@/components/page-footer";
import { generateLayoutMetadata } from "@/lib/generate-layout";
import { Suspense } from "react";

export async function generateMetadata() {
  const data = await generateLayoutMetadata("/cs2-cases");

  return data;
}

export default function CasesLayout({
  children,
}: {  
  children: React.ReactNode;
}) {
  return (
    <div className="main-padding flex w-full flex-col gap-4">
      {children}
      <Suspense>
        <PageFooter page="/cs2-cases" />
      </Suspense>
    </div>
  );
}
