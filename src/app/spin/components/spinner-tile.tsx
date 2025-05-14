import Image from "next/image";
import { memo } from "react";

import { cn } from "@/lib/utils";

import { getImagePath } from "./helpers/utils";
const SpinnerTile = memo(({ number }: { number: number }) => {
  const imagePath = getImagePath(number);

  return (
    <div
      className={cn(
        `relative overflow-hidden
        inline-block aspect-square h-[100px]
        rounded-sm transition-shadow duration-200`,
      )}
    >
      <Image
        fill
        src={imagePath}
        alt={`spin-tile`}
        className="z-10"
        loading="eager"
      />
    </div>
  );
});

SpinnerTile.displayName = "SpinnerTile";

export default SpinnerTile;
