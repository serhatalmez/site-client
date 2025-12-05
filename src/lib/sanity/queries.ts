import { defineQuery } from "next-sanity";

// Query for getting page data by slug
// Based on actual Sanity schema with _type: "pageSettings"
export const PAGE_QUERY = defineQuery(`
  *[_type == "pageSettings" && slug.current == $slug][0]{
    _id,
    title,
    "slug": slug.current,
    
    // Page Type (stored as 'type' in schema)
    type,
    pageType,
    gameMode,
    platform,
    
    // SEO FIELDS - correct field names from your schema
    seo {
      metaTitle,
      metaDescription,
      metaKeywords,
      noIndex
    },
    
    // OPEN GRAPH IMAGE
    ogImage {
      asset->{
        url,
        metadata {
          dimensions {
            width,
            height
          }
        }
      },
      alt
    },
    
    // PAGE DESCRIPTION FIELDS - nested structure
    pageDescription {
      descriptionTitle,
      descriptionContentList[] {
        _key,
        contentItem[] {
          ...,
          children[]{
            ...,
            marks,
            text,
            _type,
            _key
          },
          markDefs[]{
            ...
          },
          _type,
          _key,
          style,
          listItem,
          level
        }
      }
    },
    
    // FAQ SECTION
    faq {
      faqTitle,
      faqItems[] {
        _key,
        question,
        answer
      }
    },
    
    // SITEMAP SETTINGS - nested object
    siteMapSettings {
      includeInSitemap,
      changeFrequency,
      priority
    }
  }
`);

export const PAGE_DESCRIPTION_QUERY = defineQuery(`
  *[_type == "pageSettings" && slug.current == $slug][0]{
    // Only fetch the pageDescription field and its contents
    pageDescription {
      descriptionTitle,
      descriptionContentList[] {
        _key,
        contentItem[] {
          ...,
          children[]{
            ...,
            marks,
            text,
            _type,
            _key
          },
          markDefs[]{
            ...
          },
          _type,
          _key,
          style,
          listItem,
          level
        }
      }
    }
  }
`);

export const PAGE_FAQ_QUERY = defineQuery(`
  *[_type == "pageSettings" && slug.current == $slug][0]{
    faq {
      faqTitle,
      faqItems[] {
        _key,
        question,
        answer
      }
    }
  }
`);


// Query for getting all pages (useful for sitemap generation)
export const ALL_PAGES_QUERY = defineQuery(`
  *[_type == "page" && includeInSitemap == true]{
    "slug": slug.current,
    title,
    changeFrequency,
    priority,
    _updatedAt
  }
`);

// Query for homepage
export const HOMEPAGE_QUERY = defineQuery(`
  *[_type == "page" && slug.current == "/"][0]{
    _id,
    title,
    seo {
      title,
      description,
      keywords
    },
    ogImage {
      asset->{
        url,
        metadata {
          dimensions {
            width,
            height
          }
        }
      },
      alt
    },
    noIndex
  }
`);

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

export const BLOG_POST_SLUGS_QUERY = defineQuery(`
  *[_type == "blogPost" && defined(slug.current) && defined(publishedAt)] {
    "slug": slug.current
  }
`);
