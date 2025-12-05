
import { getPageDescriptionBySlug } from "@/lib/sanity/getPage";
import PageDescription from "./page-description";
import { headers } from "next/headers";

export const PageFooter = async () => {
  
  const h = headers();
  const pathname = (await h).get("x-invoke-path") || ""; 

  const slug = pathname.replace("/", "") || "home";

  const data = await getPageDescriptionBySlug(slug);

  if (!data) return null;
  return <PageDescription data={data.pageDescription} />;
};

// export const dynamic = "force-dynamic";
