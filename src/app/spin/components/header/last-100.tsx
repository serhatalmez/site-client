import Image from "next/image";
import { memo } from "react";

import { RouletteColorsEnum } from "@/features/spin/types";
import { colorToNumber } from "@/utils/number-to-color";
import { settings } from "@/utils/settings";

import { getImagePath } from "../helpers/utils";
import { Last100Skeleton } from "./last-100-skeleton";

interface ColorCounterProps {
  color: RouletteColorsEnum;
  count: number;
}

const ColorCounter = memo(({ color, count }: ColorCounterProps) => {
  const imagePath =
    settings.eventMode === "xmas"
      ? `https://cdn.csgold.bet/assets/v2/roulette/xmas/${color.toLowerCase()}-counter.svg`
      : `${getImagePath(colorToNumber(color))}`;

  return (
    <>
      <div className="flex items-center justify-between gap-1.5">
        <Image
          className="size-[16px]"
          width={16}
          height={16}
          src={imagePath}
          alt={"counter"}
          draggable={false}
          unoptimized
          priority
        />
        <span className={"text-center text-sm font-semibold text-white"}>
          {count}
        </span>
      </div>
    </>
  );
});

ColorCounter.displayName = "ColorCounter";

interface Last100Props {
  counts: Record<RouletteColorsEnum, number>;
  isLoading?: boolean;
}

const Last100 = ({ counts, isLoading = false }: Last100Props) => {
  if (isLoading) {
    return <Last100Skeleton />;
  }

  return (
    <div className="z-50 flex items-center gap-4 rounded-md">
      <div className="text-sm font-semibold text-light-3">Last 100</div>

      {Object.values(RouletteColorsEnum).map((color) => (
        <ColorCounter
          key={`count-${color}`}
          color={color}
          count={counts[color]}
        />
      ))}
    </div>
  );
};

export default Last100;
Last100.displayName = "Last100";
