import imageUrlBuilder from "@sanity/image-url";
import { client } from "@/config/sanity/client";

const builder = imageUrlBuilder(client);

export function urlForImage(source: any) {
  return builder.image(source);
}
