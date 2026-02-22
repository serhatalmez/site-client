import { sanityFetch } from "@/lib/sanity/client";

import { PAGE_DESCRIPTION_QUERY, PAGE_FAQ_QUERY, PAGE_QUERY } from "./queries";
import type { PageSettings } from "./sanity";

export async function getPageBySlug(slug: string) {
  return sanityFetch<PageSettings | null>(PAGE_QUERY, { slug });
}

export async function getFaqBySlug(slug: string) {
  const faqData = await sanityFetch<Pick<PageSettings, "faq"> | null>(
    PAGE_FAQ_QUERY,
    { slug },
  );
  return faqData?.faq ?? null;
}
