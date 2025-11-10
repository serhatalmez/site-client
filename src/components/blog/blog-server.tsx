import { getPayload } from "payload";

import config from "../../payload.config";
import { BlogListing } from "./blog-listing";

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  publishedAt: string;
  readingTime: number;
  featured: boolean;
  featuredImage: {
    url: string;
    alt: string;
  };
  author: {
    firstName: string;
    lastName: string;
    avatar?: {
      url: string;
    };
  };
}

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

    // Transform the data to match our interface
    const transformedPosts: BlogPost[] = result.docs.map((post: any) => ({
      id: post.id,
      title: post.title,
      slug: post.slug,
      excerpt: post.excerpt,
      publishedAt: post.publishedAt || post.createdAt,
      readingTime: post.readingTime || 5,
      featured: post.featured || false,
      featuredImage: {
        url:
          typeof post.featuredImage === "string"
            ? post.featuredImage
            : post.featuredImage?.url || "/placeholder-image.jpg",
        alt:
          typeof post.featuredImage === "object"
            ? post.featuredImage?.alt || post.title
            : post.title,
      },
      author: {
        firstName:
          typeof post.author === "object"
            ? post.author?.firstName || "Anonymous"
            : "Anonymous",
        lastName:
          typeof post.author === "object" ? post.author?.lastName || "" : "",
        avatar:
          typeof post.author === "object" && post.author?.avatar
            ? {
                url:
                  typeof post.author.avatar === "string"
                    ? post.author.avatar
                    : post.author.avatar?.url || "",
              }
            : undefined,
      },
    }));

    return (
      <BlogListing
        initialPosts={transformedPosts}
        totalPages={result.totalPages}
      />
    );
  } catch {
    return <BlogListing initialPosts={[]} totalPages={1} />;
  }
}
