import { motion } from "framer-motion";
import Image from "next/image";
import React, { memo, useMemo } from "react";
import { twMerge } from "tailwind-merge";

import AnimatedNumber from "@/components/animated-number";
import { Icons } from "@/constants/icons";
import type { ICase, ICaseSkin } from "@/features/battles/types";
import { getPriceColor, getPriceColorKey } from "@/utils/price-to-color";

import { ItemName } from "../../components/item-name";

interface SpinItemProps {
  item: ICaseSkin;
  index: number;
  currentTile: number;
  winningItem: ICaseSkin | null;
  winningTile: number;
  activateItems: number;
  currentCase: ICase;
  seat: number;
}

const WinningItemDisplay = memo(
  ({
    item,
    seat,
    winningItem,
    currentCase,
  }: {
    item: ICaseSkin;
    seat: number;
    winningItem: ICaseSkin;
    currentCase: ICase;
  }) => (
    <motion.div
      id={`winning-item-${seat}`}
      className="absolute z-40 flex w-full flex-col items-center justify-center font-bold text-white opacity-0"
      initial={{ y: 0, opacity: 0 }}
      animate={{ y: 60, opacity: 1 }}
    >
      <span className="w-[200px] overflow-hidden truncate">
        <ItemName
          spinItem
          name={item.name}
          className="text"
          color={getPriceColorKey(winningItem.price, currentCase.skins)}
        />
      </span>
      <span className="flex items-center justify-center gap-1 font-normal">
        <Icons.Coin className="size-3.5" />
        <AnimatedNumber value={winningItem.price} />
      </span>
    </motion.div>
  ),
);

WinningItemDisplay.displayName = "WinningItemDisplay";

export const BackgroundVectors = memo(({ color }: { color: string }) => (
  <>
    <Icons.CsgoldVector
      className="mask-me-down absolute z-[-1] h-[100px] w-full"
      style={{ color }}
    />
    <Icons.CsgoldVector
      className="absolute z-[-1] h-[100px] w-full opacity-70 blur-[5px]"
      style={{ color }}
    />
  </>
));

BackgroundVectors.displayName = "BackgroundVectors";

export const SpinItem = memo(
  ({
    item,
    index,
    currentTile,
    winningItem,
    winningTile,
    activateItems,
    currentCase,
    seat,
  }: SpinItemProps) => {
    const isActive = currentTile === index && index > activateItems;
    const isWinningTile = winningItem && index === winningTile && isActive;

    const itemColor = useMemo(
      () => getPriceColor(item.price, currentCase.skins),
      [item.price, currentCase.skins],
    );

    const imageClassName = useMemo(
      () =>
        twMerge(
          "absolute z-[5] w-[140px] transition-all duration-300 ease-in-out",
          item.name !== "GOLD" && "z-10 w-[140px]",
          isActive && "scale-125",
          isWinningTile &&
            "invert-(0.02) absolute z-10 rotate-3 scale-150 brightness-125",
        ),
      [item.name, isActive, isWinningTile],
    );

    const imageDimensions = useMemo(
      () => ({
        width: item.name === "GOLD" ? 72 : 172,
        height: item.name === "GOLD" ? 72 : 110,
      }),
      [item.name],
    );

    return (
      <div className="relative flex h-full items-center justify-center">
        {item.imageUrl && (
          <Image
            src={item.imageUrl}
            alt={`${item.name} skin`}
            className={imageClassName}
            {...imageDimensions}
          />
        )}

        <BackgroundVectors color={itemColor || "white"} />

        {isWinningTile && winningItem && (
          <WinningItemDisplay
            item={item}
            seat={seat}
            winningItem={winningItem}
            currentCase={currentCase}
          />
        )}
      </div>
    );
  },
);

SpinItem.displayName = "SpinItem";

export default SpinItem;
