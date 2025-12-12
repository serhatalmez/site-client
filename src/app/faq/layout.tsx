import PageFooter from "@/components/page-footer";
import { generateLayoutMetadata } from "@/lib/generate-layout";
import { Suspense } from "react";

export async function generateMetadata() {
  const data = await generateLayoutMetadata("/faq");

  return data;
}

export default function FAQLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-4 w-full main-padding items-center">
      {children}
      <Suspense>
        <PageFooter page="/faq" />
      </Suspense>
    </div>
  );
}
