import { client } from "@/lib/sanity/client";

import { PAGE_DESCRIPTION_QUERY, PAGE_FAQ_QUERY, PAGE_QUERY } from "./queries";
import type { PageSettings } from "./sanity";

export async function getPageBySlug(slug: string) {
  const page = await client.fetch(PAGE_QUERY, { slug });

  return page;
}

export async function getPageDescriptionBySlug(
  slug: string,
): Promise<PageSettings> {
  const page = await client.fetch<PageSettings>(PAGE_DESCRIPTION_QUERY, {
    slug,
  });

  return page;
}

export async function getFaqBySlug(slug: string) {
  const faqData = await client.fetch(PAGE_FAQ_QUERY, { slug });
  return faqData?.faq || null;
}
