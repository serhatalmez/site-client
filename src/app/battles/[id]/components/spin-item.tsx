// import Image from "next/image";
import React, { useRef } from "react";
import type { ClassNameValue } from "tailwind-merge";

import type {
  CaseSkinInterface,
  CaseWithSkinsInterface,
} from "@/features/battles/types";
import { cn } from "@/lib/utils";

interface SpinItemProps {
  item: CaseSkinInterface;
  currentCase: CaseWithSkinsInterface | null | undefined;
  seat: number;
  index: number;
  currentRound: number;
  className?: ClassNameValue;
  isSeededRound?: string | null;
}

const SpinItem = ({
  item,
  currentCase,
  seat,
  index,
  currentRound,
  className,
  isSeededRound,
}: SpinItemProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  if (!currentCase || !item) return null;

  const backgroundImage = item?.color
    ? `url(/assets/battles/glows/${item.color.toLowerCase()}.webp)`
    : `url(/assets/battles/glows/white.webp)`;

  const isGold = item.id === -1;
  const isGoldWinningItem = isGold && index === 40;

  const itemImgDivId = isSeededRound
    ? `spinner-item-${isSeededRound}-${index}-img`
    : `spinner-item-${currentRound}-${seat}-${index}-img`;
  const goldItemDivId = isSeededRound
    ? `csg-special-spinner-item-${isSeededRound}-${index}-gold`
    : `csg-special-spinner-item-${currentRound}-${seat}-${index}-gold`;

  if (!isGold || (isGold && !isGoldWinningItem))
    return (
      <div
        className={cn(
          "flex items-center justify-center h-[56px] md:h-[150px] w-full",
          className,
        )}
      >
        <div
          className="size-[80px] -scale-100 rounded-full opacity-75 md:size-[135px]"
          style={{
            position: "absolute",
            backgroundImage,
            backgroundPosition: "50% 50%",
            backgroundSize: "cover",
          }}
        />

        <link rel="preload" href={item.imageUrl} as="image" />
        <img
          src={item.imageUrl}
          id={itemImgDivId}
          alt={`${item.name} skin`}
          className={cn(
            "absolute z-[5] w-[56px] md:w-[130px]",
            "invert-(0.02) absolute z-10",
            "drop-shadow-item-shadow",
          )}
          draggable={false}
        />
      </div>
    );

  return (
    <div className="flex items-center justify-center">
      <div
        className={cn(
          "relative flex z-[9999] items-center justify-center h-[150px] w-[150px] rounded-full",
        )}
      >
        <video
          style={{ willChange: "transform" }}
          ref={videoRef}
          id={goldItemDivId}
          src="/assets/battles/gold.webm"
          preload="auto"
          playsInline
          muted
          draggable={false}
          className={cn(
            "absolute md:mt-0 mt-[-50px] z-[5] w-[66px] md:w-[130px]",
            "invert-(0.02) absolute z-10 !bg-transparent",
          )}
          onLoadedMetadata={(e) => (e.currentTarget.currentTime = 0)}
          onEnded={(e) => {
            e.currentTarget.currentTime = 0;
            e.currentTarget.pause();
          }}
        />
      </div>

      <div
        className="mb-[50px] size-[80px] rounded-full md:mb-0 md:size-[125px] "
        style={{
          position: "absolute",
          backgroundImage: "url(/assets/battles/glows/gold.webp)",
          backgroundPosition: "50% 50%",
          backgroundSize: "cover",
        }}
      />
    </div>
  );
};

export default SpinItem;
