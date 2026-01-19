// import Image from "next/image";
import React, { useRef } from "react";
import type { ClassNameValue } from "tailwind-merge";

import { Imgproxy } from "@/components/imgproxy";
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

  const itemDivId = isSeededRound
    ? `spinner-item-${isSeededRound}-${index}-div`
    : `spinner-item-${currentRound}-${seat}-${index}-div`;

  const itemGlowDivId = isSeededRound
    ? `spinner-item-${isSeededRound}-${index}-glow`
    : `spinner-item-${currentRound}-${seat}-${index}-glow`;

  const goldItemDivId = isSeededRound
    ? `csg-special-spinner-item-${isSeededRound}-${index}-gold`
    : `csg-special-spinner-item-${currentRound}-${seat}-${index}-gold`;

  if (!isGold || (isGold && !isGoldWinningItem))
    return (
      <div
        id={itemDivId}
        className={cn(
          "flex items-center justify-center h-[56px] md:h-[150px] w-full animate-[scaleDownAndFadeIn_0.25s_ease-in-out]",
          className,
        )}
      >
        <div className="absolute top-1/2 z-[100] mt-2 flex w-full items-center justify-center gap-1.5">
          {item.additionalData?.stickers?.map((sticker, index) => (
            <Imgproxy
              src={sticker.imageUrl}
              alt={sticker.name}
              key={index}
              className="size-6"
              crop={{
                width: 100,
                height: 100,
              }}
            />
          ))}
        </div>
        <div
          id={itemGlowDivId}
          className="size-[80px] -scale-100 rounded-full opacity-75 md:size-[135px]"
          style={{
            position: "absolute",
            backgroundImage,
            backgroundPosition: "50% 50%",
            backgroundSize: "cover",
          }}
        />

        <Imgproxy
          q={75}
          id={itemImgDivId}
          src={item.imageUrl}
          alt={`${item.name} skin`}
          pictureClassName={"absolute z-[5] w-[56px] md:w-[130px]"}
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
