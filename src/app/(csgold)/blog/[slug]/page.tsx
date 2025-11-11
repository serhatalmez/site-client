import { getPayloadHMR } from "@payloadcms/next/utilities";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import { BlogCard } from "@/components/blog/blog-card";
import { RichTextRenderer } from "@/components/blog/rich-text-renderer";
import configPromise from "@/payload.config";
import type { Post } from "@/types/payload-types";

async function getPost(
  slug: string,
): Promise<{ post: Post; relatedPosts: Post[] } | null> {
  try {
    const payload = await getPayloadHMR({ config: configPromise });

    const posts = await payload.find({
      collection: "posts",
      where: {
        slug: { equals: slug },
        status: { equals: "published" },
      },
      limit: 1,
      depth: 2,
    });

    if (posts.docs.length === 0) {
      return null;
    }

    const post = posts.docs[0];

    // Fetch related posts (recent posts, excluding current)
    const relatedPosts = await payload.find({
      collection: "posts",
      where: {
        id: { not_equals: post.id },
        status: { equals: "published" },
      },
      limit: 3,
      sort: "-publishedAt",
    });

    return {
      post,
      relatedPosts: relatedPosts.docs as Post[],
    };
  } catch {
    return null;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = await getPost(slug);

  if (!data) {
    return {
      title: "Post Not Found",
    };
  }

  const { post } = data;
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

  return {
    title: post.meta?.title || `${post.title} | CSGold Blog`,
    description: post.meta?.description || post.excerpt,
    openGraph: {
      title: post.meta?.title || post.title,
      description: post.meta?.description || post.excerpt,
      type: "article",
      url: `${baseUrl}/blog/${post.slug}`,
      images: [
        typeof post.meta?.image !== "string"
          ? {
              url: post.meta?.image?.url || "",
              width: post.meta?.image?.width || 1200,
              height: post.meta?.image?.height || 630,
              alt: post.meta?.image?.alt || "",
            }
          : {
              url: post.meta?.image?.toString() || "",
              width: 1200,
              height: 630,
              alt: post.title,
            },
      ],
      publishedTime: post.publishedAt ?? undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: post.meta?.title || post.title,
      description: post.meta?.description || post.excerpt,
      images: [post.meta?.image?.toString() || post.featuredImage.toString()],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = await getPost(slug);

  if (!data) {
    notFound();
  }

  const { post, relatedPosts } = data;

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  if (typeof post.featuredImage === "string") return null;

  return (
    <div className="min-h-screen max-w-screen-md">
      <div className="mb-6 flex items-end justify-between">
        <h1 className="text-3xl font-bold text-light-1">{post.title}</h1>
      </div>
      <Image
        src={post.featuredImage.url || ""}
        alt={post.featuredImage.alt || ""}
        width={1200}
        height={600}
        className="h-96 w-full rounded-lg object-cover"
        priority
      />
      <p className="my-3 text-sm font-medium text-light-3">
        <time dateTime={post.createdAt}>{formatDate(post.createdAt)}</time>
        <span> ({post.readingTime} min read)</span>
      </p>

      {/* Content */}

      <article className="mb-6 text-light-2">
        <RichTextRenderer content={post.content} />
      </article>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <>
          <h2 className="mb-3 text-xl font-bold text-light-1">Related Posts</h2>
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-3">
            {relatedPosts.map((relatedPost) => (
              <BlogCard
                key={relatedPost.id}
                post={relatedPost}
                variant="related"
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
