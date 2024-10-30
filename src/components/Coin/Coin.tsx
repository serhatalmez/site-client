import { twMerge } from "tailwind-merge";

import Image from "next/image";

const Coin = ({ size = "md", className }: ICoinProps) => {
  const sizes = {
    sm: "w- h-6",
    md: "w-8 h-8",
    lg: "w-10 h-10",
  };

  return (
    <Image
      className={twMerge(sizes[size], className)}
      src="/assets/v2/coin.svg"
      alt="coin"
      width={24}
      height={24}
    />
  );
};

interface ICoinProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

export { Coin };
