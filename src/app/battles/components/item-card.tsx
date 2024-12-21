import "./item-card.css";

import Image from "next/image";
import React from "react";
import { twMerge } from "tailwind-merge";

import AnimatedNumber from "@/components/animated-number";
import { Icons } from "@/constants/icons";
import type { ICaseSkin } from "@/features/battles/types";

import { ItemName } from "./item-name";

interface ItemCardProps {
  item?: ICaseSkin;
  crateItems?: ICaseSkin[];
}

const ItemCard: React.FC<ItemCardProps> = ({ item }) => {
  return (
    <div
      className={twMerge(
        "transition-all duration-300 ease-in-out",
        item
          ? "card-content relative z-10 flex h-[110px] w-full items-center justify-between overflow-hidden rounded-md border border-gray-b bg-clip-padding p-4"
          : "flex h-[105px] w-full items-center justify-center rounded-md border-gray-b bg-gradient-to-t from-dark-secondary to-gray-secondary",
      )}
      style={
        {
          "--item-color": item?.color,
          border: item ? `1px solid ${item.color}10` : "1px solid transparent",
        } as React.CSSProperties
      }
    >
      {item ? (
        <div className="flex w-full items-center justify-between">
          <div className="flex w-full flex-col text-white">
            <span className="w-full items-center overflow-hidden truncate text-xs">
              <ItemName
                breakLine
                useShortWear
                name={item.name || ""}
                className="text-white"
              />
            </span>
            <span className="flex items-center gap-1 text-sm text-white">
              <Icons.Coin className="size-3" />
              <AnimatedNumber value={item.price} />
            </span>
            <span className="w-full items-center overflow-hidden truncate text-xs text-foreground">
              {(item.odds * 100).toFixed(2)}%
            </span>
          </div>

          <div className="relative z-10 mr-4 flex w-[70px] items-center justify-center">
            <Image
              src={item.imageUrl ? item.imageUrl : ""}
              alt="item"
              className="z-10 h-auto w-[84px]"
              width={item.name === "GOLD" ? 200 : 72}
              height={item.name === "GOLD" ? 200 : 64}
            />
            <Icons.BattleTileIcon
              className="absolute size-[85px] opacity-40"
              style={{ color: item.color }}
            />
          </div>
        </div>
      ) : (
        <Icons.LogoGradient className="size-12 opacity-25" />
      )}
    </div>
  );
};

export default ItemCard;
