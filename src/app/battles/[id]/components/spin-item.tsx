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
  currentCase: ICase;
  seat: number;
  index: number;
}

const WinningItemDisplay = memo(
  ({
    item,
    seat,
    currentCase,
  }: {
    item: ICaseSkin;
    seat: number;
    currentCase: ICase;
  }) => (
    <motion.div
      id={`winning-item-${seat}`}
      className="absolute z-40 flex h-12 w-full flex-col justify-start font-bold text-white opacity-0 max-md:text-xs"
      initial={{ y: 0, opacity: 0 }}
      animate={{ y: 60, opacity: 1 }}
    >
      <span className="mt-2 w-auto overflow-hidden truncate max-md:mt-0 ">
        <ItemName
          spinItem
          name={item.name}
          displayWearContainer={false}
          color={getPriceColorKey(item.price, currentCase.skins)}
        />
      </span>
      <span className="flex items-center justify-center gap-1 font-normal">
        <Icons.Coin className="size-3.5 max-md:size-3" />
        <AnimatedNumber value={item.price} />
      </span>
    </motion.div>
  ),
);

WinningItemDisplay.displayName = "WinningItemDisplay";

export const BackgroundVectors = memo(({ color }: { color: string }) => (
  <>
    <div
      className="absolute z-[-1] size-[60px] rounded-full opacity-20 blur-3xl max-md:size-12 max-md:blur-md"
      style={{ backgroundColor: color }}
    />
    <Icons.CsgoldVector
      className="mask-me-down absolute z-[-1] h-[140px] w-full opacity-60 max-md:h-16"
      style={{ color }}
    />
    <Icons.CsgoldVector
      className="absolute z-[-1] h-[140px] w-full opacity-30 blur-[5px] max-md:h-14"
      style={{ color }}
    />
  </>
));

BackgroundVectors.displayName = "BackgroundVectors";

export const SpinItem = ({
  item,
  highlightItem,
  currentCase,
  seat,
  index,
}: SpinItemProps) => {
  const itemColor = useMemo(
    () => getPriceColor(item.price, currentCase.skins),
    [item.price, currentCase.skins],
  );

  const imageClassName = useMemo(
    () =>
      twMerge(
        "absolute z-[5] w-[130px] transition-all duration-300 ease-in-out max-md:w-[56px]",
        item.name !== "GOLD" && "z-10 w-[130px]",
        highlightItem &&
          "invert-(0.02) absolute z-10 rotate-4 !scale-[1.45] max-md:!scale-[1.3]",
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
      className={twMerge(
        "relative flex items-center justify-center h-[150px] max-md:!h-[56px]",
      )}
    >
      {item.imageUrl && (
        <Image
          src={item.imageUrl}
          alt={`${item.name} skin`}
          className={imageClassName}
          id={`spinner-item-${seat}-${index}-image`}
          {...imageDimensions}
        />
      )}

      <BackgroundVectors color={itemColor || "white"} />

      {highlightItem && (
        <WinningItemDisplay item={item} seat={seat} currentCase={currentCase} />
      )}
    </motion.div>
  );
};

SpinItem.displayName = "SpinItem";

export default SpinItem;
