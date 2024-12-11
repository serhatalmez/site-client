import "./item-card.css";

import Image from "next/image";
import React from "react";
import { twMerge } from "tailwind-merge";

import AnimatedNumber from "@/components/animated-number";
import { Icons } from "@/constants/icons";
import type { ICaseSkin } from "@/features/battles/types";
import { commafy } from "@/utils/commafy";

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
          ? "border card-content relative z-10 flex h-[105px] w-full items-center justify-between overflow-hidden rounded-md bg-clip-padding p-4"
          : "flex h-[105px] w-full items-center justify-center rounded-md bg-gradient-to-t border-gray-b from-dark-secondary to-gray-secondary",
      )}
      style={
        {
          "--item-color": item?.color,
          border: item ? `1px solid ${item.color}40` : "1px solid transparent",
        } as React.CSSProperties
      }
    >
      {item ? (
        <div className="flex w-full items-center justify-between">
          <div className="flex w-full max-w-[120px] flex-col text-white">
            <span className="inline-block w-full max-w-[160px] items-center overflow-hidden text-ellipsis text-xs text-nowrap">
              {item.name}
            </span>
            <span className="flex items-center gap-1 text-primary text-sm">
              <Icons.Coin className="size-3" />
              <AnimatedNumber value={item.price} />
            </span>
            <span className="text-[10px] text-white/80">
              {commafy(item.odds * 100)}%
            </span>
          </div>
          <div className="relative z-10 flex w-[70px] items-center justify-center">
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
