import { getPageBySlug } from "@/lib/sanity/getPage";

import PageDescription from "./page-description";
import { PageSettings } from "@/lib/sanity/sanity";

import PageFAQ from "./page-faq";

export default async function PageFooter({ page }: { page: string }) {
  const data = await getPageBySlug(page);

  return (
    <>
      {data?.pageDescription && (
        <PageDescription
          data={data.pageDescription as PageSettings["pageDescription"]}
        />
      )}
      {data?.faq && <PageFAQ data={data?.faq as PageSettings["faq"]} />}
    </>
  );
}

export const dynamic = "force-dynamic";
