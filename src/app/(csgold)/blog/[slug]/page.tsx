import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";

import { getPayloadHMR } from "@payloadcms/next/utilities";
import configPromise from "@/payload.config";
import { RichTextRenderer } from "@/components/blog/rich-text-renderer";
import { BlogCard } from "@/components/blog/blog-card";

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: any;
  publishedAt: string;
  readingTime: number;
  featured?: boolean;
  featuredImage: {
    url: string;
    alt: string;
  };
  author: {
    firstName: string;
    lastName: string;
    bio?: string;
    avatar?: {
      url: string;
    };
  };
  meta?: {
    title?: string;
    description?: string;
    image?: {
      url: string;
    };
  };
}

interface PageProps {
  params: {
    slug: string;
  };
}

async function getPost(
  slug: string,
): Promise<{ post: BlogPost; relatedPosts: BlogPost[] } | null> {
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

    const post = posts.docs[0] as BlogPost;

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
      relatedPosts: relatedPosts.docs as BlogPost[],
    };
  } catch (error) {
    return null;
  }
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const data = await getPost(params.slug);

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
        {
          url: post.meta?.image?.url || post.featuredImage.url,
          width: 1200,
          height: 630,
          alt: post.featuredImage.alt,
        },
      ],
      publishedTime: post.publishedAt,
      authors: [`${post.author.firstName} ${post.author.lastName}`],
    },
    twitter: {
      card: "summary_large_image",
      title: post.meta?.title || post.title,
      description: post.meta?.description || post.excerpt,
      images: [post.meta?.image?.url || post.featuredImage.url],
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const data = await getPost(params.slug);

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

  return (
    <div className="min-h-screen max-w-screen-md">
      <div className="mb-6 flex justify-between items-end">
        <h1 className="text-3xl font-bold text-light-1">{post.title}</h1>
      </div>
      <Image
        src={post.featuredImage.url}
        alt={post.featuredImage.alt}
        width={1200}
        height={600}
        className="h-96 w-full object-cover rounded-lg"
        priority
      />
      <p className="text-sm my-3 text-light-3 font-medium">
        <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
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
