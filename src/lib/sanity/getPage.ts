import { client } from "@/lib/sanity/client";
import { PAGE_DESCRIPTION_QUERY, PAGE_FAQ_QUERY, PAGE_QUERY } from "./queries";
import { PageDescriptionData } from "./sanity";

export async function getPageBySlug(slug: string) {
 
  console.log("SLUG RECEIVED:", slug);

  const page = await client.fetch(PAGE_QUERY, { slug });

  console.log("FETCHED PAGE:", page);

  return page;
}


export async function getPageDescriptionBySlug(slug: string): Promise<PageDescriptionData> {

  const page = await client.fetch<PageDescriptionData>(PAGE_DESCRIPTION_QUERY, { slug });

  return page;
}

export async function getFaqBySlug(slug: string) {
  const faqData = await client.fetch(PAGE_FAQ_QUERY, { slug });
  return faqData?.faq || null;
}