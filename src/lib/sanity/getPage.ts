import { client } from "@/lib/sanity/client";
import { PAGE_QUERY } from "./queries";

export async function getPageBySlug(slug: string) {
 
  console.log("SLUG RECEIVED:", slug);

  const page = await client.fetch(PAGE_QUERY, { slug });

  console.log("FETCHED PAGE:", page);

  return page;
}
