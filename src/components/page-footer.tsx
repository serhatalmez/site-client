import { headers } from "next/headers";

import { getPageDescriptionBySlug } from "@/lib/sanity/getPage";

import PageDescription from "./page-description";

export const PageFooter = async () => {
  const h = headers();
  const pathname = (await h).get("x-invoke-path") || "";

  const slug = pathname.replace("/", "") || "home";

  const data = await getPageDescriptionBySlug(slug);
  console.log(data);
  if (!data) return null;
  return <PageDescription data={data.pageDescription} />;
};

// export const dynamic = "force-dynamic";
