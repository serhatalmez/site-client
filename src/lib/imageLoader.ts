import { generateUrl } from "@imgproxy/imgproxy-js-core";
import { type ImageLoaderProps } from "next/image";

// The address of your imgproxy server
const imgproxyEndpoint =
  process.env.NEXT_PUBLIC_IMGPROXY_ENDPOINT ||
  "https://dv58yh1dcgwcc.cloudfront.net";

// This will not work for assets you using locally and not exist on main domain,
// if you want to use imgproxy for local development, you need to set up a local imgproxy server.
// const imgproxyBaseUrl =
//   process.env.NEXT_PUBLIC_IMGPROXY_BASE_URL || "https://csgodiamonds.com";

const isDev = process.env.NODE_ENV === "development";

// eslint-disable-next-line import/no-anonymous-default-export
export default ({ src, width, quality }: ImageLoaderProps) => {
  if (isDev) return src;
  // const fullSrc = new URL(src, imgproxyBaseUrl).toString();

  // const path = generateUrl(
  //   { value: fullSrc, type: "plain" },
  //   { width, quality },
  // );

  // return `${fullSrc}`;

  return src;
};
