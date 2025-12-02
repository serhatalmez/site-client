// import { headers } from "next/headers";

// import { PAGE_BY_SLUG_QUERY } from "@/lib/sanity/queries";

// import PageDescription from "./page-description";

// export const PageFooter = async () => {
//   const headerList = await headers();

//   const slug = headerList.get("x-original-pathname") || "/";
//   // console.log("Fetching page settings for slug:", slug.));
//   const data = (
//     await client.fetch(
//       PAGE_BY_SLUG_QUERY,
//       { slug },
//       {
//         cache: "no-store",
//       },
//     )
//   )[0];

//   console.log("Fetched page description data:", data);

//   if (!data) return null;

//   return <PageDescription data={data.pageDescription} />;
// };

// export const dynamic = "force-dynamic";
