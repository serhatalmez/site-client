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