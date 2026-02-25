import PageFooter from "@/components/page-footer";
import { generateLayoutMetadata } from "@/lib/generate-metadata";
import { Suspense } from "react";

export async function generateMetadata() {
  const data = await generateLayoutMetadata("/faq");

  return data;
}

export default function FAQLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="main-padding flex w-full flex-col items-center gap-4">
      {children}
      <Suspense>
        <PageFooter page="/faq" />
      </Suspense>
    </div>
  );
}
