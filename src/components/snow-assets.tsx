import Image from "next/image";

type SnowVariant = "left" | "center" | "right" | "right-big" | "left-big";
type SnowSize = "small" | "medium" | "large";

// BASE_URL/${variant}.webp
const BASE_URL = "https://cdn.csgold.bet/assets/v2/xmas/new_assets";

interface SnowAssetProps {
  variant: SnowVariant;
  size: SnowSize;
  className?: string;
}
const ConfigurableSnow = ({ variant, size, className }: SnowAssetProps) => {
  let widthClass = "";
  switch (size) {
    case "small":
      widthClass = "w-24";
      break;
    case "large":
      widthClass = "w-48";
    default:
      widthClass = "w-24";
      break;
  }

  return (
    <Image
      src={`${BASE_URL}/${variant}.webp`}
      alt="Snow Asset"
      width={1000}
      height={1000}
      className={`${widthClass} h-auto ${className ?? ""}`}
    />
  );
};

export { ConfigurableSnow };

