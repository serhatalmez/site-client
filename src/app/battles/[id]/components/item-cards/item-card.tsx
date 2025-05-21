/* eslint-disable @next/next/no-img-element */
import Image from "next/image";
import React, { useState } from "react";

import DetailOverlay from "@/app/battles/components/detail-overlay";
import { ItemName } from "@/app/battles/components/item-name";
import AnimatedNumber from "@/components/animated-number";
import type { CaseSkinInterface } from "@/features/battles/types";
import DiceNoBorder from "@/icons/dice_no_border.svg";
import { cn } from "@/lib/utils";
import type { PRICE_COLORS } from "@/utils/price-to-color";

const GRADE_TO_COLORS = {
  WHITE: {
    background: "#191B23",
    stroke: "#242733",
    oddContainerBackground: "#282C35",
    oddContainerText: "#B0C4D8",
  },
  LIGHT_GRAY: {
    background: "#191B23",
    stroke: "#242733",
    oddContainerBackground: "#282C35",
    oddContainerText: "#B0C4D8",
  },
  GRAY: {
    background: "#161923",
    stroke: "#1E222F",
    oddContainerBackground: "#1B2939",
    oddContainerText: "#4BBCFE",
  },
  BLUE: {
    background: "#161826",
    stroke: "#202337",
    oddContainerBackground: "#1B203C",
    oddContainerText: "#4B69FE",
  },
  RESTRICTED: {
    background: "#191626",
    stroke: "#242037",
    oddContainerBackground: "#241B3C",
    oddContainerText: "#8845FF",
  },
  PURPLE: {
    background: "#1B1523",
    stroke: "#251D30",
    oddContainerBackground: "#2A1833",
    oddContainerText: "#B12FC1",
  },
  RED: {
    background: "#1E171D",
    stroke: "#2B212A",
    oddContainerBackground: "#331C22",
    oddContainerText: "#EB4C4B",
  },
  ORANGE: {
    background: "#1C1C1A",
    stroke: "#282825",
    oddContainerBackground: "#2D2A18",
    oddContainerText: "#CAAC05",
  },
  GOLD: {
    background: "#1E1C1C",
    stroke: "#282525",
    oddContainerBackground: "#332B1F",
    oddContainerText: "#F1AE35",
  },

  unknown: {
    background: "#15171E",
    stroke: "#242733",
    oddContainerBackground: "#282C35",
    oddContainerText: "#15171E",
  },
  LIGHT_BLUE: {
    background: "#161826",
    stroke: "#202337",
    oddContainerBackground: "#1B203C",
    oddContainerText: "#4B69FE",
  },
  PINK: {
    background: "#1B1523",
    stroke: "#251D30",
    oddContainerBackground: "#2A1833",
    oddContainerText: "#B12FC1",
  },
};

const MAIN_COLORS = {
  GOLD: "#F1AE35",
  RED: "#EB4C4B",
  ORANGE: "#CAAC05",
  PURPLE: "#B12FC1",
  BLUE: "#4B69FE",
  GRAY: "#4BBCFE",
  LIGHT_GRAY: "#B0C4D8",
  LIGHT_BLUE: "#4B69FE",
  unknown: "#15171E",
};

interface ItemCardProps {
  item?: CaseSkinInterface;
}

const ItemCard = ({ item }: ItemCardProps) => {
  const [showDetails, setShowDetails] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  function handleCardClick() {
    setShowDetails(!showDetails);
  }

  const itemData = item;

  const colorSet =
    GRADE_TO_COLORS[itemData?.color as keyof typeof PRICE_COLORS] ||
    GRADE_TO_COLORS.unknown;

  return (
    <div
      className={cn(
        `group relative z-10 flex size-full flex-col items-center justify-center rounded-lg w-full h-[150px]
     md:h-[202px] transition-all duration-120 linear cursor-pointer overflow-hidden`,
        !itemData && "cursor-not-allowed",
      )}
      style={{
        backgroundColor:
          colorSet.oddContainerText +
          (itemData ? (isHovered ? "1A" : "0A") : "FF"),
      }}
      onMouseEnter={() => setIsHovered(itemData ? true : false)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={itemData ? handleCardClick : undefined}
    >
      {!itemData ? (
        <div className="flex flex-col items-center">
          <DiceNoBorder className="size-11 text-dark-1 md:size-20" />
        </div>
      ) : (
        <>
          {/* glow */}
          {/* <div
            className="mb-[60px] size-[80px] -scale-100  rounded-full group-hover:brightness-[1.12] md:size-[135px] "
            style={{
              position: "absolute",
              backgroundImage,
              backgroundPosition: "50% 50%",
              backgroundSize: "cover",
            }}
          /> */}
          <div
            className="plus-lighter mb-16 size-16 opacity-75 mix-blend-plus-lighter blur-lg"
            style={{
              position: "absolute",
              backgroundImage: `radial-gradient(circle, ${colorSet.oddContainerText} 0%, transparent 100%)`,
            }}
          />
          <div
            className="plus-lighter mb-16 size-8 opacity-75 mix-blend-plus-lighter blur-md"
            style={{
              position: "absolute",
              backgroundImage: `radial-gradient(circle, ${colorSet.oddContainerText} 0%, transparent 100%)`,
            }}
          />
          <DetailOverlay itemData={itemData} showDetails={showDetails} />
          <div
            className={cn(
              "w-full flex items-center justify-center cursor-pointer",
            )}
          >
            <div
              className="absolute right-2 top-2 hidden w-auto rounded px-1 py-0.5 text-[10px] group-hover:block md:px-2 md:py-1 md:text-xs "
              style={{
                background: colorSet.oddContainerBackground,
                color: colorSet.oddContainerText,
              }}
            >
              {(itemData.odds * 100).toFixed(2)}%
            </div>

            <div className="relative top-[-24px] z-[100] aspect-[106/97] h-[100px] w-3/4 max-w-[107px] md:top-[-36px]">
              <Image
                src={itemData.imageUrl}
                alt="item"
                fill
                objectFit="contain"
                className="size-full object-contain drop-shadow-lg"
              />
            </div>
          </div>

          <div className="absolute bottom-3 flex w-full flex-col items-center justify-center gap-3">
            <ItemName
              breakLine
              name={itemData.name}
              className="mb-1 w-full text-center text-white"
            />

            <div className="flex items-center gap-1 text-xs font-bold text-gold-light-1 md:gap-2">
              <AnimatedNumber
                value={itemData.price}
                animate={false}
                showCoins
              />
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default ItemCard;
