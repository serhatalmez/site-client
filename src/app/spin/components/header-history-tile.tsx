"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { twMerge } from "tailwind-merge";
import { useShallow } from "zustand/react/shallow";

import { useAppStore } from "@/features/app/store";
import { numberToBgColor } from "@/utils/number-to-color";
import { settings } from "@/utils/settings";

export default function HeaderHistoryTile({
  entry,
  index,
  active,
}: {
  entry: number;
  index: number;
  active: boolean;
}) {
  const { isTablet } = useAppStore(
    useShallow((state) => ({ isTablet: state.isTablet })),
  );

  const rollToColor = (roll: number): string => {
    if (roll >= 1 && roll <= 7) return "red";
    if (roll >= 8 && roll <= 14) return "black";
    if (roll == 15 || roll == 16) return "bait";
    return "gold";
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, x: 20 }}
      animate={{ opacity: 1, scale: 1, x: 0 }}
      transition={{ duration: 0.2, delay: index * 0.05 }}
      key={`entry-${index}`}
      className={twMerge(
        "flex h-8 w-8 items-center justify-center rounded-sm brightness-[0.85]",
        numberToBgColor(entry, true),
        active && "brightness-[1]",
      )}
    >
      <Image
        width={isTablet ? 10 : 16}
        height={isTablet ? 10 : 16}
        className="inner-image-roulette"
        src={
          settings.eventMode === "xmas"
            ? `https://cdn.csgold.bet/assets/v2/roulette/xmas/${rollToColor(entry).toLowerCase()}.svg`
            : `https://cdn.csgold.bet/assets/v2/roulette/v2.2/${rollToColor(entry).toLowerCase()}-counter.svg`
        }
        alt={`${rollToColor(entry)} circle`}
      />
    </motion.div>
  );
}
