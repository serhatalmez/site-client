import { defineQuery } from "next-sanity";

// GROQ query to fetch page settings by slug
export const PAGE_BY_SLUG_QUERY = defineQuery(`
 *[_type == "pageSettings" && slug.current == $slug]
  // || 
  // *[
  //   _type == "pageSettings" &&
  //   $slug match slug.current
  // ]
`);

// GROQ query to fetch all published blog posts
export const ALL_BLOG_POSTS_QUERY = defineQuery(`
  *[_type == "blogPost" && defined(publishedAt)] | order(publishedAt desc) {
    _id,
    title,
    slug,
    excerpt,
    image {
      asset->{
        _id,
        url,
        metadata {
          dimensions {
            width,
            height
          }
        }
      },
      alt,
      hotspot,
      crop
    },
    publishedAt,
    _createdAt,
    _updatedAt
  }
`);

// GROQ query to fetch a single blog post by slug
export const BLOG_POST_BY_SLUG_QUERY = defineQuery(`
  *[_type == "blogPost" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    excerpt,
    image {
      asset->{
        _id,
        url,
        metadata {
          dimensions {
            width,
            height
          }
        }
      },
      alt,
      hotspot,
      crop
    },
    content,
    seo {
      metaTitle,
      metaDescription,
      metaKeywords,
      ogImage {
        asset->{
          _id,
          url
        },
        alt
      },
      noIndex
    },
    publishedAt,
    _createdAt,
    _updatedAt
  }
`);

// GROQ query to fetch blog post slugs for static generation
export const BLOG_POST_SLUGS_QUERY = defineQuery(`
  *[_type == "blogPost" && defined(slug.current) && defined(publishedAt)] {
    "slug": slug.current
  }
`);
