import Link from "next/link";
import Image from "next/image";
import { BlogPost } from "@/features/sanity/types/sanity";
import { urlForImage } from "@/lib/sanity/image";
import { formatDate } from "@/lib/utils";

interface BlogCardProps {
  post: BlogPost;
}

export function BlogCard({ post }: BlogCardProps) {
  return (
    <article className="bg-dark-2 rounded-lg overflow-hidden hover:bg-dark-1 transition-colors duration-300">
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
              className="text-sm text-light-3 mb-2 block"
            >
              {formatDate(post.publishedAt)}
            </time>
          )}

          {/* Title */}
          <h2 className="text-xl font-bold text-light-1 mb-3 line-clamp-2 hover:text-yellow-2 transition-colors">
            {post.title}
          </h2>

          {/* Excerpt */}
          {post.excerpt && (
            <p className="text-light-2 text-sm line-clamp-3 leading-relaxed">
              {post.excerpt}
            </p>
          )}

          {/* Read More */}
          <div className="mt-4">
            <span className="text-light-1 text-xs font-bold hover:text-yellow-2 transition-colors">
              Read More
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
