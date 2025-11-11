"use client";

import { useState } from "react";

import type { Post } from "@/types/payload-types";

import { BlogCard } from "./blog-card";

interface BlogListingProps {
  initialPosts: Post[];
  totalPages: number;
}

export function BlogListing({
  initialPosts = [],
  totalPages: initialTotalPages = 1,
}: BlogListingProps) {
  const [posts] = useState<Post[]>(initialPosts);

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
