"use client";

import { useState } from "react";
import { BlogCard } from "./blog-card";

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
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
    avatar?: {
      url: string;
    };
  };
}

interface BlogListingProps {
  initialPosts: BlogPost[];
  totalPages: number;
}

export function BlogListing({
  initialPosts = [],
  totalPages: initialTotalPages = 1,
}: BlogListingProps) {
  const [posts] = useState<BlogPost[]>(initialPosts);

  return (
    <div>
      {/* Blog Posts Grid */}
      <div className="mb-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {posts && posts.length > 0 ? (
          posts.map((post) => (
            <BlogCard key={post.id} post={post} variant="grid" />
          ))
        ) : (
          <div className="col-span-full py-8 text-center">
            <p className="text-light-2">No blog posts found.</p>
          </div>
        )}
      </div>
    </div>
  );
}
