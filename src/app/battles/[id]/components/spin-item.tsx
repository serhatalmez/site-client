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
  highlightItem: boolean;
  winningItem: ICaseSkin | null;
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
    <div
      className="absolute z-[-1] size-[80px] rounded-full opacity-20 blur-3xl"
      style={{ backgroundColor: color }}
    />
    <Icons.CsgoldVector
      className="mask-me-down absolute z-[-1] h-[140px] w-full opacity-60"
      style={{ color }}
    />
    <Icons.CsgoldVector
      className="absolute z-[-1] h-[140px] w-full opacity-30 blur-[5px]"
      style={{ color }}
    />
  </>
));

BackgroundVectors.displayName = "BackgroundVectors";

export const SpinItem = memo(
  ({ item, highlightItem, winningItem, currentCase, seat }: SpinItemProps) => {
    const isWinningTile = winningItem && highlightItem;

    const itemColor = useMemo(
      () => getPriceColor(item.price, currentCase.skins),
      [item.price, currentCase.skins],
    );

    const imageClassName = useMemo(
      () =>
        twMerge(
          "absolute z-[5] w-[160px] transition-all duration-300 ease-in-out",
          item.name !== "GOLD" && "z-10 w-[160px]",
          highlightItem && "invert-(0.02) absolute z-10 rotate-2 scale-150",
        ),
      [item.name, highlightItem],
    );

    const imageDimensions = useMemo(
      () => ({
        width: item.name === "GOLD" ? 72 : 172,
        height: item.name === "GOLD" ? 72 : 110,
      }),
      [item.name],
    );

    return (
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 15 }}
        transition={{ duration: 0.1, ease: "easeInOut" }}
        className="relative flex h-full items-center justify-center"
      >
        {item.imageUrl && (
          <Image
            src={item.imageUrl}
            alt={`${item.name} skin`}
            className={imageClassName}
            {...imageDimensions}
          />
        )}

        <BackgroundVectors color={itemColor || "white"} />

        {isWinningTile && (
          <WinningItemDisplay
            item={item}
            seat={seat}
            winningItem={winningItem}
            currentCase={currentCase}
          />
        )}
      </motion.div>
    );
  },
);

SpinItem.displayName = "SpinItem";

export default SpinItem;
