import { getPageBySlug } from "@/lib/sanity/getPage";

import { PageSettings } from "@/lib/sanity/sanity";
import PageDescription from "./page-description";


export default async function PageFooter({ page }: { page: string }) {
  const data = await getPageBySlug(page);

  return (
    <>
      {data?.pageDescription && (
        <PageDescription
          data={data.pageDescription as PageSettings["pageDescription"]}
          faqData={data?.faq as PageSettings["faq"]}
        />
      )}
    </>
  );
}

export const dynamic = "force-dynamic";
