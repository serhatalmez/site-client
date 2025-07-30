import { Trans } from "@lingui/react/macro";
import Image from "next/image";
import { memo } from "react";

import { RouletteColorsEnum } from "@/features/spin/types";
import { cn } from "@/lib/utils";
import {
  colorToNumber,
  colorToTileImageBorderClassName,
} from "@/utils/number-to-color";

import { getImagePath } from "../helpers/utils";
import { Last100Skeleton } from "./last-100-skeleton";

interface ColorCounterProps {
  color: RouletteColorsEnum;
  count: number;
}

const ColorCounter = memo(({ color, count }: ColorCounterProps) => {
  return (
    <>
      <div className="flex items-center justify-between gap-1.5">
        {color === RouletteColorsEnum.BAIT ? (
          <div className="inline-flex items-center">
            <Image
              className="relative size-[16px]"
              width={16}
              height={16}
              src="/assets/spin_tiles/T_Bait.webp"
              alt={"bait"}
              draggable={false}
              unoptimized
              priority
            />
            <Image
              className={cn(
                "relative -ml-1 size-[18px] rounded-full",
                colorToTileImageBorderClassName(
                  "bait" as "red" | "black" | "gold" | "bait",
                ),
              )}
              width={16}
              height={16}
              src="/assets/spin_tiles/CT_Bait.webp"
              alt={"bait"}
              draggable={false}
              unoptimized
              priority
            />
          </div>
        ) : (
          <Image
            className="size-[16px]"
            width={16}
            height={16}
            src={getImagePath(colorToNumber(color))}
            alt={`${color} tile`}
            draggable={false}
            unoptimized
            priority
          />
        )}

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
      <div className="text-sm font-semibold text-light-2">
        {" "}
        <Trans id="spin.history.last100">Last 100</Trans>
      </div>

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
