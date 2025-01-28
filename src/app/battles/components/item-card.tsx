import Image from "next/image";
import React from "react";
import { twMerge } from "tailwind-merge";

import AnimatedNumber from "@/components/animated-number";
import { Icons } from "@/constants/icons";
import type { ICaseSkin } from "@/features/battles/types";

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

interface ItemCardProps {
  item?: ICaseSkin;
  crateItems?: ICaseSkin[];
}

const ItemCard: React.FC<ItemCardProps> = ({ item }) => {
  const mainColor = MAIN_COLORS[item?.color as keyof typeof MAIN_COLORS];
  const backgroundColor =
    BACKGROUND_COLORS[item?.color as keyof typeof BACKGROUND_COLORS];

  return (
    <div
      className={twMerge(
        "transition-all duration-300 ease-in-out",
        item
          ? "relative z-10 flex h-[110px] w-full items-center justify-between overflow-hidden rounded border border-transparent p-4"
          : "flex h-[105px] w-full items-center justify-center rounded-md",
        "hover:border-white/10",
      )}
      style={{
        backgroundColor,
      }}
    >
      {item ? (
        <div className="flex w-full items-center justify-between">
          <div className="relative z-10 mr-4 flex w-[120px] items-center justify-center">
            <div
              className="absolute mb-2 ml-2 size-4 rounded-full opacity-90 blur-[10px]"
              style={{
                backgroundColor: mainColor,
              }}
            />
            <div
              className="absolute  mb-2 ml-2 size-10 rounded-full opacity-80  blur-xl"
              style={{
                backgroundColor: mainColor,
              }}
            />

            <Image
              src={item.imageUrl ? item.imageUrl : ""}
              alt="item"
              className="z-10 h-auto w-[120px] drop-shadow-lg"
              width={item.name === "GOLD" ? 200 : 72}
              height={item.name === "GOLD" ? 200 : 64}
            />
          </div>
          <div className="flex w-full flex-col text-white">
            <span className="w-full items-center overflow-hidden truncate">
              <ItemName
                breakLine
                name={item.name || ""}
                className="text-white"
              />
            </span>
            <span className="mt-2 flex items-center gap-1.5 font-bold text-white">
              <Icons.Coin className="size-5" />
              <AnimatedNumber value={item.price} />
            </span>
          </div>
          <span
            className="absolute right-3 top-3 rounded px-2 py-1 text-xs text-white/50"
            style={{
              background: mainColor + "1A",
              color: mainColor,
            }}
          >
            {(item.odds * 100).toFixed(item.odds * 100 < 10 ? 4 : 2)}%
          </span>
        </div>
      ) : (
        <Icons.Logo className="size-12 opacity-25" />
      )}
    </div>
  );
};

export default ItemCard;
