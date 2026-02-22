import { Metadata } from "next";

import { BlogCard } from "@/components/blog-card";
import { sanityFetch } from "@/lib/sanity/client";
import { ALL_BLOG_POSTS_QUERY } from "@/lib/sanity/queries";
import { BlogPost } from "@/lib/sanity/sanity";

export const metadata: Metadata = {
  title: "Blog - CSGODiamonds.com",
  description:
    "Latest news, updates, and insights from CSGODiamonds gaming platform",
};

async function BlogListPage() {
  const blogPosts = (await sanityFetch(
    ALL_BLOG_POSTS_QUERY,
  )) as unknown as BlogPost[];

  return (
    <div className="main-padding">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-4xl md:text-3xl font-bold text-light-1">
          CSGODIAMONDS.com Blog
        </h1>
      </div>

      {/* Blog Posts Grid */}
      {blogPosts && blogPosts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <BlogCard key={post._id} post={post} />
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="text-center py-16">
          <div className="mb-6">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-dark-4 flex items-center justify-center">
              <span className="text-2xl">📝</span>
            </div>
            <h3 className="text-xl font-semibold text-light-1 mb-2">
              No Blog Posts Yet
            </h3>
            <p className="text-light-2 max-w-md mx-auto">
              We're working on creating amazing content for you. Check back soon
              for updates!
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default BlogListPage;
