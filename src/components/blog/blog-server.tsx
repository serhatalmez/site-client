import { getPayload } from "payload";

import config from "../../payload.config";
import { BlogListing } from "./blog-listing";

export async function BlogServer() {
  try {
    const payload = await getPayload({
      config,
    });

    const result = await payload.find({
      collection: "posts",
      where: {
        status: {
          equals: "published",
        },
      },
      sort: "-publishedAt",
      limit: 12,
      depth: 2,
    });

    return (
      <BlogListing initialPosts={result.docs} totalPages={result.totalPages} />
    );
  } catch {
    return <BlogListing initialPosts={[]} totalPages={1} />;
  }
}
