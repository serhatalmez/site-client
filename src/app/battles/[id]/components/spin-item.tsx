// import Image from "next/image";
import Image from "next/image";
import React, { useRef } from "react";

import { ItemName } from "@/app/battles/components/item-name";
import AnimatedNumber from "@/components/animated-number";
import type {
  CaseSkinInterface,
  CaseWithSkinsInterface,
} from "@/features/battles/types";
// import { getPriceColor } from "@/utils/price-to-color";
import { cn } from "@/lib/utils";

interface SpinItemProps {
  item: CaseSkinInterface;
  currentCase: CaseWithSkinsInterface | null | undefined;
  seat: number;
  index: number;
  currentRound: number;
  isSeededRound?: string | null;
}

const SpinItem = ({
  item,
  currentCase,
  seat,
  index,
  currentRound,
  isSeededRound,
}: SpinItemProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  if (!currentCase || !item) return null;

  const backgroundImage = item?.color
    ? `url(/battles/glows/${item.color.toLowerCase()}.webp)`
    : `url(/battles/glows/white.webp)`;

  const isGold = item.id === -1;

  const itemInfoDivId = isSeededRound
    ? `spinner-item-${isSeededRound}-${index}-info`
    : `spinner-item-${currentRound}-${seat}-${index}-info`;
  const itemImgDivId = isSeededRound
    ? `spinner-item-${isSeededRound}-${index}-img`
    : `spinner-item-${currentRound}-${seat}-${index}-img`;
  const goldItemDivId = isSeededRound
    ? `csg-special-spinner-item-${isSeededRound}-${index}-gold`
    : `csg-special-spinner-item-${currentRound}-${seat}-${index}-gold`;

  if (!isGold)
    return (
      <div className="flex items-center justify-center">
        <div
          className="size-[80px] -scale-100 rounded-full opacity-75 md:size-[135px]"
          style={{
            position: "absolute",
            backgroundImage,
            backgroundPosition: "50% 50%",
            backgroundSize: "cover",
          }}
        />
        <div
          className={cn(
            "relative flex z-[9999] items-center justify-center md:h-[150px] md:w-[150px] rounded-full",
          )}
          style={{ willChange: "transform" }}
        >
          <div
            id={itemInfoDivId}
            className={` left-0 top-0 z-[999] mt-[110px] flex size-full scale-[0.7] flex-col items-center justify-center opacity-0 md:scale-100`}
          >
            <div className=" relative z-[999] mt-[-100px] flex w-auto overflow-hidden truncate md:mt-0 ">
              <ItemName spinItem name={item.name} displayWearContainer={true} />
            </div>
            <div className="relative z-[999] flex items-center justify-center gap-1 text-sm font-bold text-gold-light-1">
              <AnimatedNumber value={item.price} animate={false} showCoins />
            </div>
          </div>
          <Image
            src={item.imageUrl}
            width={150}
            height={150}
            id={itemImgDivId}
            alt={`${item.name} skin`}
            className={cn(
              "absolute z-[5] w-[56px] md:w-[130px]",
              "invert-(0.02) absolute z-10",
              "drop-shadow-item-shadow",
            )}
          />
          {/* <div
            className="absolute size-[50px] md:size-[125px] rounded-full opacity-80 brightness-100 group-hover:brightness-[1.1] group-hover:scale-110 transition duration-100 linear"
            style={{
              backgroundImage,
              // backgroundSize: "cover",
              // backgroundPosition: "center",
            }}
          /> */}
        </div>

        <style jsx>{`
          @keyframes wiggleY {
            0%,
            100% {
              transform: translateY(0);
            }
            50% {
              transform: translateY(-4px);
            }
          }
        `}</style>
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
          src="/battles/200x200.webm"
          preload="auto"
          playsInline
          muted
          className={cn(
            "absolute md:mt-0 mt-[-50px] z-[5] w-[66px] md:w-[130px]",
            "invert-(0.02) absolute z-10",
            "drop-shadow-item-shadow",
          )}
          onLoadedMetadata={(e) => (e.currentTarget.currentTime = 0)}
        />
      </div>

      <div
        className="mb-[50px] size-[80px] -scale-100 rounded-full md:mb-0 md:size-[125px] "
        style={{
          position: "absolute",
          backgroundImage: "url(/battles/glows/gold.webp)",
          backgroundPosition: "50% 50%",
          backgroundSize: "cover",
        }}
      />

      {/* <div
        className="absolute size-[50px] md:size-[125px] rounded-full opacity-80 brightness-100 group-hover:brightness-[1.1] group-hover:scale-110 transition duration-100 linear"
        style={{
          backgroundImage,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      /> */}
    </div>
  );
};

export default SpinItem;
