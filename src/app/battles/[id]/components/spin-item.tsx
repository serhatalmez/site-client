import { motion } from "framer-motion";
import Image from "next/image";
import React, { memo, useMemo } from "react";
import { twMerge } from "tailwind-merge";

import AnimatedNumber from "@/components/animated-number";
import { Icons } from "@/constants/icons";
import type { ICase, ICaseSkin } from "@/features/battles/types";
import { cn } from "@/lib/utils";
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
      className="absolute -bottom-4 z-40 flex h-24 w-full flex-col justify-start font-bold text-white opacity-0 max-md:text-xs"
      initial={{ y: 0, opacity: 0 }}
      animate={{ y: 60, opacity: 1 }}
    >
      <span className="mt-2 w-auto overflow-hidden truncate max-md:mt-0 ">
        <ItemName
          spinItem
          name={item.name}
          displayWearContainer={true}
          color={getPriceColorKey(item.price, currentCase.skins)}
        />
      </span>
      <span className="flex items-center justify-center gap-1 text-sm font-bold text-gold-light-1">
        <Icons.Coin className="size-3.5 max-md:size-3" />
        <AnimatedNumber value={item.price} />
      </span>
    </motion.div>
  ),
);

WinningItemDisplay.displayName = "WinningItemDisplay";

const ItemGlowIcon = memo(({ color }: { color: string }) => {
  // Generate unique IDs for this instance of the SVG
  const uniqueId = React.useId();
  const filterId1 = `filter0_f_${uniqueId}`;
  const filterId2 = `filter1_f_${uniqueId}`;
  const gradientId1 = `paint0_radial_${uniqueId}`;
  const gradientId2 = `paint1_radial_${uniqueId}`;

  return (
    <svg
      width="210"
      height="186"
      viewBox="0 0 210 186"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g
        style={{ mixBlendMode: "plus-lighter" }}
        opacity="0.75"
        filter={`url(#${filterId1})`}
      >
        <ellipse
          cx="105.383"
          cy="93.3704"
          rx="58.3835"
          ry="46.3704"
          fill={`url(#${gradientId1})`}
        />
      </g>
      <g
        style={{ mixBlendMode: "plus-lighter" }}
        opacity="0.75"
        filter={`url(#${filterId2})`}
      >
        <ellipse
          cx="105.386"
          cy="93.3708"
          rx="25.9482"
          ry="20.6091"
          fill={`url(#${gradientId2})`}
        />
      </g>
      <defs>
        <filter
          id={filterId1}
          x="0.900002"
          y="0.900002"
          width="208.966"
          height="184.94"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="BackgroundImageFix"
            result="shape"
          />
          <feGaussianBlur
            stdDeviation="23.05"
            result="effect1_foregroundBlur_17_2180"
          />
        </filter>
        <filter
          id={filterId2}
          x="69.4375"
          y="62.7617"
          width="71.8945"
          height="61.2188"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="BackgroundImageFix"
            result="shape"
          />
          <feGaussianBlur
            stdDeviation="5"
            result="effect1_foregroundBlur_17_2180"
          />
        </filter>
        <radialGradient
          id={gradientId1}
          cx="0"
          cy="0"
          r="1"
          gradientUnits="userSpaceOnUse"
          gradientTransform="translate(105.383 93.3704) rotate(90) scale(46.3704 58.3835)"
        >
          <stop stopColor={color} />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </radialGradient>
        <radialGradient
          id={gradientId2}
          cx="0"
          cy="0"
          r="1"
          gradientUnits="userSpaceOnUse"
          gradientTransform="translate(105.386 93.3708) rotate(90) scale(20.6091 25.9482)"
        >
          <stop stopColor={color} />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
});

ItemGlowIcon.displayName = "ItemGlowIcon";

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
          className={cn(imageClassName, "drop-shadow-item-shadow")}
          id={`spinner-item-${seat}-${index}-image`}
          {...imageDimensions}
        />
      )}
      <ItemGlowIcon color={itemColor || "white"} />
      {highlightItem && (
        <WinningItemDisplay item={item} seat={seat} currentCase={currentCase} />
      )}
    </motion.div>
  );
};

SpinItem.displayName = "SpinItem";

export default SpinItem;
