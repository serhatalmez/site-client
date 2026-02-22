import { createClient, QueryParams } from "next-sanity";

import { dataset, projectId, apiVersion } from "./env";

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false,
});

type SanityFetchOptions = {
  next?: {
    revalidate?: number;
    tags?: string[];
  };
  cache?: RequestCache;
};

export const sanityFetch = <T>(
  query: string,
  params?: QueryParams,
  options: SanityFetchOptions = {},
) =>
  client.fetch<T>(query, 
    
    params ?? {}, {
    next: {
      revalidate: 60,
      ...options.next,
    },
    cache: options.cache,
  });
