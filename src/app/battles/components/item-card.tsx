import React, { useState } from "react";
import { twMerge } from "tailwind-merge";
import Image from "next/image";
import { Icons } from "@/constants/icons";
import AnimatedNumber from "@/components/animated-number";
import { ItemName } from "./item-name";

const BACKGROUND_COLORS = {
  ORANGE: "#191917",
  PURPLE: "#1A131B",
  BLUE: "#11131D",
  GRAY: "#13151B",
  LIGHT_GRAY: "#15161B",
};

const MAIN_COLORS = {
  ORANGE: "#CAAC05",
  PURPLE: "#B12FC1",
  BLUE: "#4B69FE",
  GRAY: "#4BBCFE",
  LIGHT_GRAY: "#B0C4D8",
};

interface UnifiedItem {
  id: string | number;
  color: keyof typeof MAIN_COLORS;
  name: string;
  odds: number;
  price: number;
  imageUrl: string;
  ticketStart?: number;
  ticketEnd?: number;
}

interface ItemCardProps {
  item?: any;
  id?: string | number;
  color?: keyof typeof MAIN_COLORS;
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
        color: item.color as keyof typeof MAIN_COLORS,
        name: item.skin?.name || item.name,
        odds: item.odds,
        price: item.price,
        imageUrl: item.skin?.imageUrl || item.imageUrl,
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

  if (!itemData) {
    return null;
  }

  const mainColor = MAIN_COLORS[itemData.color];
  const backgroundColor = BACKGROUND_COLORS[itemData.color];

  const handleCardClick = () => {
    setShowDetails(!showDetails);
  };

  if (!itemData.name) {
    return (
      <div
        className={twMerge(
          "flex items-center justify-center rounded-md",
          orientation === "vertical" ? "w-36 h-56" : "h-[105px] w-full",
        )}
        style={{ backgroundColor }}
      >
        <Icons.Logo className="size-12 opacity-25" />
      </div>
    );
  }

  const DetailOverlay = () => (
    <div className="absolute inset-0 z-40 flex flex-col gap-2 rounded-md bg-gray-900/50 p-4 text-xs font-medium">
      <div className="flex flex-col">
        <span className="text-white">Price</span>
        <div className="flex items-center gap-0.5">
          <Icons.Coin className="size-3" />
          <span className="text-white">{itemData.price}</span>
        </div>
      </div>

      <div className="flex flex-col">
        <span className="text-white">Ticket Range</span>
        <span className="text-gray-300">
          {itemData.ticketStart} - {itemData.ticketEnd}
        </span>
      </div>

      <div className="flex flex-col">
        <span className="text-white">Odds</span>
        <span className="text-gray-300">
          {(itemData.odds * 100).toFixed(2)}%
        </span>
      </div>
      <div className="flex flex-col">
        <span className="text-white">Full Name</span>
        <span className="text-gray-300">{itemData.name}</span>
      </div>
    </div>
  );

  if (orientation === "vertical") {
    return (
      <div
        className="relative z-10 flex h-56 w-36 cursor-pointer flex-col items-center justify-center overflow-hidden rounded p-4 border border-transparent hover:border-white/10"
        style={{ backgroundColor }}
        onClick={handleCardClick}
      >
        {showDetails && <DetailOverlay />}
        <div className={twMerge("w-full", showDetails && "opacity-30 blur-sm")}>
          <span
            className="absolute right-3 top-3 rounded px-2 py-1 text-xs"
            style={{
              background: mainColor + "1A",
              color: mainColor,
            }}
          >
            {(itemData.odds * 100).toFixed(2)}%
          </span>

          <div className="relative z-10 mt-8 flex items-center justify-center">
            <div
              className="absolute h-4 w-4 rounded-full opacity-90 blur-[10px]"
              style={{ backgroundColor: mainColor }}
            />
            <div
              className="absolute h-10 w-10 rounded-full opacity-80 blur-xl"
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

          <div className="flex w-full flex-col mt-6 items-center text-white text-center">
            <ItemName breakLine name={itemData.name} className="text-white" />
            <span className="mt-3 flex items-center justify-center gap-1.5 font-bold text-payout-gold">
              <Icons.Coin className="h-5 w-5" />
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
        "hover:border-white/10",
      )}
      style={{ backgroundColor }}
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
          <span className="mt-2 flex items-center gap-1.5 font-bold text-white">
            <Icons.Coin className="size-5" />
            <AnimatedNumber value={itemData.price} />
          </span>
        </div>
        <span
          className="absolute right-3 top-3 rounded px-2 py-1 text-xs text-white/50"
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
