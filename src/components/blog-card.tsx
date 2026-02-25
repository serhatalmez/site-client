import { urlForImage } from "@/lib/sanity/image";
import { BlogPost } from "@/lib/sanity/sanity";
import Image from "next/image";
import Link from "next/link";

interface BlogCardProps {
  post: BlogPost;
}

export function BlogCard({ post }: BlogCardProps) {
  return (
    <article className="overflow-hidden rounded-lg bg-dark-2 transition-colors duration-300 hover:bg-dark-1">
      <Link href={`/blog/${post.slug?.current}`} className="block">
        {/* Featured Image */}
        {post.image?.asset && (
          <div className="relative h-48 w-full overflow-hidden">
            <Image
              src={urlForImage(post.image).width(400).height(210).url()}
              alt={post.image.alt || post.title || "Blog post image"}
              fill
              className="object-cover transition-transform duration-200 hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
        )}

        {/* Content */}
        <div className="p-6">
          {/* Published Date */}
          {post.publishedAt && (
            <time
              dateTime={post.publishedAt}
              className="mb-2 block text-sm text-light-3"
            >
              {new Date(post.publishedAt).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </time>
          )}

          {/* Title */}
          <h2 className="mb-3 line-clamp-2 text-xl font-bold text-light-1 transition-colors hover:text-primary">
            {post.title}
          </h2>

          {/* Excerpt */}
          {post.excerpt && (
            <p className="line-clamp-3 text-sm leading-relaxed text-light-2">
              {post.excerpt}
            </p>
          )}

          {/* Read More */}
          <div className="mt-4">
            <span className="text-xs font-bold text-light-1 transition-colors hover:text-primary">
              Read More
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
