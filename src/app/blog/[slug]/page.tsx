import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { PortableText } from "@portabletext/react";
import { sanityFetch } from "@/config/sanity/client";
import {
  BLOG_POST_BY_SLUG_QUERY,
  BLOG_POST_SLUGS_QUERY,
} from "@/config/sanity/queries";
import { BlogPost } from "@/features/sanity/types/sanity";
import { urlForImage } from "@/lib/sanity/image";
import { formatDate } from "@/lib/utils";
import { portableTextComponents } from "@/components/portable-text";

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const slugs = await sanityFetch<{ slug: string }[]>({
    query: BLOG_POST_SLUGS_QUERY,
  });

  return slugs.map((item: { slug: string }) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const blogPost = await sanityFetch<BlogPost>({
    query: BLOG_POST_BY_SLUG_QUERY,
    params: { slug },
  });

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
  const blogPost = await sanityFetch<BlogPost>({
    query: BLOG_POST_BY_SLUG_QUERY,
    params: { slug },
  });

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
            className="text-light-1 hover:text-yellow-2 text-sm font-medium transition-colors"
          >
            Back to Blog
          </Link>
        </nav>
      </div>

      <article className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Article Header */}
          <header className="mb-2">
            {/* Featured Image */}
            {blogPost.image?.asset && (
              <div className="relative h-64 md:h-96 w-full overflow-hidden rounded-lg mb-3">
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
                  className="text-light-3 text-sm font-normal block"
                >
                  {formatDate(blogPost.publishedAt)}
                </time>
              )}
            </div>

            {/* Title */}
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-light-1 mb-4 leading-tight">
              {blogPost.title}
            </h1>

            {/* Excerpt */}
            {blogPost.excerpt && (
              <p className="text-lg text-light-2 leading-relaxed max-w-3xl">
                {blogPost.excerpt}
              </p>
            )}
          </header>

          {/* Article Content */}
          {blogPost.content && (
            <div className="prose prose-invert prose-lg max-w-none">
              <div className="text-light-2 leading-relaxed [&>*]:mb-1.5 [&>h1]:text-light-1 [&>h2]:text-light-1 [&>h3]:text-light-1 [&>h4]:text-light-1 [&>h5]:text-light-1 [&>h6]:text-light-1">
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
