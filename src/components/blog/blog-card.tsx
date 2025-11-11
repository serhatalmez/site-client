"use client";

import Image from "next/image";
import Link from "next/link";

import type { Post } from "@/types/payload-types";

interface BlogCardProps {
  post: Post;
  variant?: "grid" | "related";
}

export function BlogCard({ post, variant = "grid" }: BlogCardProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  if (typeof post.featuredImage === "string") return null;

  return (
    <Link href={`/blog/${post.slug}`} className="group block">
      <article className="overflow-hidden rounded-lg bg-dark-2 transition-all hover:-translate-y-1">
        <div className="relative">
          <Image
            src={post.featuredImage.url || ""}
            alt={post.featuredImage.alt || ""}
            width={post.featured ? 800 : 400}
            height={post.featured ? 400 : 250}
            className="h-48 w-full object-cover md:h-56"
          />
          {post.featured && (
            <div className="absolute left-4 top-4">
              <span className="rounded-full bg-yellow-500 px-3 py-1 text-sm font-medium text-white">
                Featured
              </span>
            </div>
          )}
        </div>

        <div className="p-6">
          <div className="mb-3 flex items-center justify-between text-sm text-light-3">
            <time dateTime={post.createdAt}>{formatDate(post.createdAt)}</time>
            <span>{post.readingTime} min read</span>
          </div>

          <h3 className="mb-1.5 text-xl font-bold text-white transition-colors group-hover:text-yellow-2">
            {post.title}
          </h3>

          <p className="line-clamp-3 text-light-2">{post.excerpt}</p>
        </div>
      </article>
    </Link>
  );
}
