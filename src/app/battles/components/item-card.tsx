import "@/app/battles/components/battle.css";

import Image from "next/image";
import React from "react";
import { twMerge } from "tailwind-merge";

import ChipsIcon from "@/assets/icons/coin.svg";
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
          ? "card-content relative z-10 flex h-[105px] w-full items-center justify-between overflow-hidden rounded-md bg-clip-padding p-4"
          : "flex h-[105px] w-full items-center justify-center rounded-md bg-gradient-to-t from-dark-secondary to-gray-main",
      )}
      style={{ "--item-color": item?.color } as React.CSSProperties}
    >
      {item ? (
        <div className="flex w-full items-center justify-between">
          <div className="flex w-full max-w-[120px] flex-col font-bold text-white">
            <span className="inline-block w-full max-w-[160px] items-center overflow-hidden text-ellipsis text-nowrap">
              {item.name}
            </span>
            <span className="flex items-center gap-1.5 font-semibold text-primary">
              <ChipsIcon />
              <AnimatedNumber value={item.price} formatter={commafy} />
            </span>
          </div>
          <div className="relative z-10 flex w-[70px] items-center justify-center">
            <Image
              src={item.imageUrl ? item.imageUrl : ""}
              alt="item"
              className="z-10 mr-4 h-auto w-[84px]"
              width={item.name === "GOLD" ? 200 : 72}
              height={item.name === "GOLD" ? 200 : 64}
            />
            {/* <Icons.LogoGradient className="absolute opacity-25 size-12 text-gold-main" /> */}
            <Icons.BattleTileIcon className="absolute size-[85px] text-black" />
          </div>
          <div className="absolute bottom-0 left-0 flex h-[30px] w-full items-center justify-center text-xs text-white">
            <span>{commafy(item.odds * 100)}% Drop Chance</span>
          </div>
        </div>
      ) : (
        <Icons.LogoGradient className="size-12 text-gold-main opacity-25" />
      )}
    </div>
  );
};

export default ItemCard;
