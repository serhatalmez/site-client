import "./ItemCard.scss";

import Image from "next/image";
import React from "react";
import { twMerge } from "tailwind-merge";

import ChipsIcon from "@/assets/icons/coin.svg";
import { Icons } from "@/constants/icons";
import type { ICaseSkin } from "@/features/battles/types";
import { getPriceColor } from "@/utils/priceToColor";

interface ItemCardProps {
  item?: ICaseSkin;
  crateItems?: ICaseSkin[];
}

const ItemCard: React.FC<ItemCardProps> = ({ item, crateItems }) => {
  const priceColor = getPriceColor(item?.price ?? 0, crateItems ?? []);
  return (
    <div
      className={twMerge('transition-all duration-300 ease-in-out',
        item
          ? "card-content relative z-10 flex h-[105px] w-full items-center justify-between overflow-hidden rounded-md bg-clip-padding p-4"
          : "flex h-[105px] w-full items-center justify-center rounded-md bg-gradient-to-t from-dark-secondary to-gray-main",
      )}
    >
      {item ? (
        <>
          <div className="flex flex-col w-full font-bold text-white ">
            <span className={twMerge("inline-block w-full max-w-[160px] items-center overflow-hidden text-ellipsis text-nowrap", `bg-[${priceColor}]`)}>
              {item.name}
            </span>
            <span className="flex items-center gap-1.5 font-semibold text-primary">
              <ChipsIcon />
              {item.price.toFixed(2)}
            </span>
          </div>
          <div className="relative z-10 flex items-center justify-center">
            <Image
              src={item.imageUrl ? item.imageUrl : ""}
              alt="item"
              className="z-10 mr-4 h-auto w-[84px]"
              width={item.name === "GOLD" ? 200 : 72}
              height={item.name === "GOLD" ? 200 : 64}
            />
            {/* <Icons.LogoGradient className="absolute opacity-25 size-12 text-gold-main" /> */}
            <Icons.BattleTileIcon className="absolute size-[85px]" />
          </div>
          {/* <div className="absolute bottom-0 left-0 flex h-[30px] w-full items-center justify-center text-xs text-primary/60">
            <span>{commafy(item.odds * 100)}% DROP CHANCE</span>
          </div> */}
        </>
      ) : (
        <Icons.LogoGradient className="opacity-25 size-12 text-gold-main" />
      )}
    </div>
  );
};

export default ItemCard;
