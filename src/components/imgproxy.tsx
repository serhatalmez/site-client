import {
  generateImageUrl,
  type IGenerateImageUrl,
} from "@imgproxy/imgproxy-node";
import type { StaticImageData } from "next/image";

type Options = NonNullable<IGenerateImageUrl["options"]>;
type Format = Options["format"];

type ImgproxyProps = {
  id?: string;
  pictureClassName?: string;
  className?: string;
  src: string | StaticImageData;
  alt?: string;
  fill?: boolean;
} & Omit<Options, "resize" | "size" | "resize_type" | "dpr" | "format">;

// The address of your imgproxy server
const imgproxyEndpoint =
  process.env.NEXT_PUBLIC_IMGPROXY_ENDPOINT || "https://imgproxy.csgold.gg";

// This will not work for assets you using locally and not exist on main domain,
// if you want to use imgproxy for local development, you need to set up a local imgproxy server.
const imgproxyBaseUrl =
  process.env.NEXT_PUBLIC_IMGPROXY_BASE_URL || "https://csgold.gg";

export const Imgproxy = ({
  className,
  src,
  alt,
  width,
  height,
  id,
  pictureClassName,
  fill = false,
  ...imgproxyOptions
}: ImgproxyProps) => {
  const resolvedSrc = typeof src === "string" ? src : src.src;
  const fullSrc = new URL(resolvedSrc, imgproxyBaseUrl).toString();

  const imagproxyUrl = (format: Format, dpr: number) =>
    generateImageUrl({
      endpoint: imgproxyEndpoint,
      url: {
        value: fullSrc,
        displayAs: "plain",
      },
      options: {
        resize: {
          width,
          height,
          resizing_type: fill ? "fill-down" : "fit",
        },
        format,
        dpr,
        ...imgproxyOptions,
      },
    });

  const srcSet = (format?: Format) =>
    [`${imagproxyUrl(format, 1)} 1x`, `${imagproxyUrl(format, 2)} 2x`].join(
      ", ",
    );

  const classNames = [className, fill ? "object-cover" : "object-contain"]
    .filter(Boolean)
    .join(" ");

  return (
    <picture className={pictureClassName}>
      {/* <source srcSet={srcSet("avif")} type="image/avif" /> */}
      {/* <source srcSet={srcSet("webp")} type="image/webp" /> */}
      <img
        id={id}
        src={imagproxyUrl("webp", 2)}
        alt={alt}
        className={classNames}
        width={width || undefined}
        height={height || undefined}
        loading="lazy"
        decoding="async"
      />
    </picture>
  );
};
