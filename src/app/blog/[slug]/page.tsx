import { PortableText } from "@portabletext/react";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { portableTextComponents } from "@/components/portable-text";
import { sanityFetch } from "@/lib/sanity/client";
import { urlForImage } from "@/lib/sanity/image";
import {
  BLOG_POST_BY_SLUG_QUERY,
  BLOG_POST_SLUGS_QUERY,
} from "@/lib/sanity/queries";
import { BlogPost } from "@/lib/sanity/sanity";

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const blogPost = (await sanityFetch(BLOG_POST_BY_SLUG_QUERY, {
    slug,
  })) as unknown as BlogPost;

  if (!blogPost) {
    return {
      title: "Blog Post Not Found - CSGold",
    };
  }

  const title = blogPost.seo?.metaTitle || blogPost.title || "Blog Post";
  const description =
    blogPost.seo?.metaDescription ||
    blogPost.excerpt ||
    "Read our latest blog post";
  const ogImage = blogPost.seo?.ogImage?.asset
    ? urlForImage(blogPost.seo.ogImage).width(1200).height(630).url()
    : blogPost.image?.asset
      ? urlForImage(blogPost.image).width(1200).height(630).url()
      : undefined;

  return {
    title: `${title} - CSGold`,
    description,
    keywords: blogPost.seo?.metaKeywords,
    openGraph: {
      title,
      description,
      type: "article",
      publishedTime: blogPost.publishedAt,
      images: ogImage
        ? [{ url: ogImage, width: 1200, height: 630 }]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ogImage ? [ogImage] : undefined,
    },
    robots: {
      index: !blogPost.seo?.noIndex,
      follow: !blogPost.seo?.noIndex,
    },
  };
}

async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const blogPost = (await sanityFetch(BLOG_POST_BY_SLUG_QUERY, {
    slug,
  })) as unknown as BlogPost;

  if (!blogPost) {
    notFound();
  }

  return (
    <div>
      {/* Header */}

      <div className="container mx-auto px-4">
        <nav className="mb-4">
          <Link
            href="/blog"
            className="text-sm font-medium text-light-1 transition-colors hover:text-primary"
          >
            Back to Blog
          </Link>
        </nav>
      </div>

      <article className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl">
          {/* Article Header */}
          <header className="mb-2">
            {/* Featured Image */}
            {blogPost.image?.asset && (
              <div className="relative mb-3 h-64 w-full overflow-hidden rounded-lg md:h-96">
                <Image
                  src={urlForImage(blogPost.image)
                    .width(1200)
                    .height(600)
                    .url()}
                  alt={
                    blogPost.image.alt || blogPost.title || "Blog post image"
                  }
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1200px) 100vw, 1200px"
                />
              </div>
            )}

            {/* Meta Information */}
            <div className="mb-6 text-right">
              {blogPost.publishedAt && (
                <time
                  dateTime={blogPost.publishedAt}
                  className="block text-sm font-normal text-light-3"
                >
                  {new Date(blogPost.publishedAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </time>
              )}
            </div>

            {/* Title */}
            <h1 className="mb-4 text-3xl font-bold leading-tight text-light-1 md:text-4xl lg:text-5xl">
              {blogPost.title}
            </h1>

            {/* Excerpt */}
            {blogPost.excerpt && (
              <p className="max-w-3xl text-lg leading-relaxed text-light-2">
                {blogPost.excerpt}
              </p>
            )}
          </header>

          {/* Article Content */}
          {blogPost.content && (
            <div className="prose prose-invert prose-lg max-w-none">
              <div className="leading-relaxed text-light-2 [&>*]:mb-1.5 [&>h1]:text-light-1 [&>h2]:text-light-1 [&>h3]:text-light-1 [&>h4]:text-light-1 [&>h5]:text-light-1 [&>h6]:text-light-1">
                <PortableText
                  value={blogPost.content}
                  components={portableTextComponents}
                />
              </div>
            </div>
          )}
        </div>
      </article>
    </div>
  );
}

export default BlogPostPage;
