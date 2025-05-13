import Image from "next/image";
import React, { useState } from "react";
import { twMerge } from "tailwind-merge";

import AnimatedNumber from "@/components/animated-number";
import Coin from "@/icons/coin.svg";
import DiceNoBorder from "@/icons/dice_no_border.svg";
import { commafy } from "@/utils/commafy";

import { ItemName } from "./item-name";

const GRADE_TO_COLORS = {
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
    oddContainerText: "#B0C4D8",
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

interface UnifiedItem {
  id: string | number;
  color: string;
  name: string;
  odds: number;
  price: number;
  imageUrl: string;
  ticketStart?: number;
  ticketEnd?: number;
}

interface ItemCardProps {
  item?: UnifiedItem;
  id?: string | number;
  color?: string;
  name?: string;
  odds?: number;
  price?: number;
  imageUrl?: string;
  ticketStart?: number;
  ticketEnd?: number;
  orientation?: "horizontal" | "vertical";
}

const ItemCard: React.FC<ItemCardProps> = (props) => {
  const [showDetails, setShowDetails] = useState(false);
  const {
    item,
    orientation = "horizontal",
    id,
    color,
    name,
    odds,
    price,
    imageUrl,
    ticketStart,
    ticketEnd,
  } = props;

  const itemData: UnifiedItem | null = item
    ? {
        id: item.id,
        color: item.color,
        name: item.name,
        odds: item.odds,
        price: item.price,
        imageUrl: item.imageUrl,
        ticketStart: item.ticketStart,
        ticketEnd: item.ticketEnd,
      }
    : name &&
        color &&
        typeof odds === "number" &&
        typeof price === "number" &&
        imageUrl
      ? {
          id: id || "0",
          color,
          name,
          odds,
          price,
          imageUrl,
          ticketStart,
          ticketEnd,
        }
      : null;

  const handleCardClick = () => {
    setShowDetails(!showDetails);
  };

  if (!itemData?.name) {
    return (
      <div
        className={twMerge(
          "flex items-center justify-center rounded bg-dark-3",
          orientation === "vertical"
            ? "w-full h-56 max-md:h-36 "
            : "h-[105px] w-full max-md:h-36 ",
        )}
      >
        <DiceNoBorder className="size-20 text-dark-1" />
      </div>
    );
  }

  const mainColor = MAIN_COLORS[itemData.color as keyof typeof MAIN_COLORS];
  const colorSet = GRADE_TO_COLORS[itemData.color as keyof typeof MAIN_COLORS];
  const backgroundColor = colorSet.background;

  const DetailOverlay = () => (
    <div className="absolute inset-0 z-40 flex flex-col gap-2 rounded-lg p-4 text-xs font-medium text-white">
      <div className="flex flex-col">
        <span>Price</span>
        <div className="flex items-center gap-1 text-sm">
          <Coin className="size-3" />
          <span className="opacity-80">{commafy(itemData?.price)}</span>
        </div>
      </div>

      <div className="flex flex-col">
        <span>Ticket Range</span>
        <span className="opacity-80">
          {itemData.ticketStart} - {itemData.ticketEnd}
        </span>
      </div>

      <div className="flex flex-col">
        <span>Odds</span>
        <span className="opacity-80">{(itemData.odds * 100).toFixed(2)}%</span>
      </div>
      <div className="flex flex-col">
        <span>Full Name</span>
        <span className="opacity-80">{itemData.name}</span>
      </div>
    </div>
  );

  if (orientation === "vertical") {
    return (
      <div
        className="relative z-10 flex h-56 w-full cursor-pointer flex-col items-center justify-center overflow-hidden rounded-lg border border-transparent p-4 hover:border-current"
        style={{ backgroundColor, color: colorSet.stroke }}
        onClick={handleCardClick}
      >
        {showDetails && <DetailOverlay />}
        <div className={twMerge("w-full", showDetails && "opacity-30 blur-sm")}>
          <span
            className="absolute right-2 top-2 rounded px-2 py-1 text-xs"
            style={{
              background: colorSet.oddContainerBackground,
              color: colorSet.oddContainerText,
            }}
          >
            {(itemData.odds * 100).toFixed(2)}%
          </span>

          <div className="relative z-10 mt-8 flex items-center justify-center">
            <div
              className="absolute size-4 rounded-full opacity-90 blur-[10px]"
              style={{ backgroundColor: mainColor }}
            />
            <div
              className="absolute size-10 rounded-full opacity-80 blur-xl"
              style={{ backgroundColor: mainColor }}
            />
            <Image
              src={itemData.imageUrl}
              alt="item"
              className="z-10 h-auto drop-shadow-lg"
              width={itemData.name === "GOLD" ? 200 : 112}
              height={itemData.name === "GOLD" ? 200 : 126}
            />
          </div>

          <div className="mt-4 flex w-full flex-col items-center text-center text-white">
            <ItemName breakLine name={itemData.name} className="text-white" />
            <span className="mt-1 flex items-center justify-center gap-1 text-sm font-bold text-gold-light-1">
              <Coin className="size-3.5" />
              <AnimatedNumber value={itemData.price} />
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={twMerge(
        "transition-all duration-300 ease-in-out",
        "relative z-10 flex h-[110px] w-full  items-center justify-between overflow-hidden rounded border border-transparent p-4",
        "hover:border-current",
      )}
      style={{ backgroundColor, color: colorSet.stroke }}
    >
      {showDetails && <DetailOverlay />}
      <div
        className={twMerge(
          "flex w-full items-center justify-between",
          showDetails && "opacity-30 blur-sm",
        )}
      >
        <div className="relative z-10 mr-4 flex w-[120px] items-center justify-center">
          <div
            className="absolute mb-2 ml-2 size-4 rounded-full opacity-90 blur-[10px]"
            style={{ backgroundColor: mainColor }}
          />
          <div
            className="absolute mb-2 ml-2 size-10 rounded-full opacity-80 blur-xl"
            style={{ backgroundColor: mainColor }}
          />
          <Image
            src={itemData.imageUrl}
            alt="item"
            className="z-10 h-auto w-[120px] drop-shadow-lg"
            width={itemData.name === "GOLD" ? 200 : 72}
            height={itemData.name === "GOLD" ? 200 : 64}
          />
        </div>
        <div className="flex w-full flex-col text-white">
          <span className="w-full items-center overflow-hidden truncate">
            <ItemName breakLine name={itemData.name} className="text-white" />
          </span>
          <span className="mt-1 flex items-center gap-1.5 text-white">
            <Coin className="size-4" />
            <AnimatedNumber value={itemData.price} />
          </span>
        </div>

        <span
          className="absolute right-3 top-3 rounded px-2 py-1 text-xs"
          style={{
            background: mainColor + "1A",
            color: mainColor,
          }}
        >
          {(itemData.odds * 100).toFixed(2)}%
        </span>
      </div>
    </div>
  );
};

export default ItemCard;
