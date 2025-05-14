"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { twMerge } from "tailwind-merge";

import { settings } from "@/utils/settings";

import { getImagePath } from "../helpers/utils";

export default function HeaderHistoryTile({
  entry,
  index,
  active,
}: {
  entry: number;
  index: number;
  active: boolean;
}) {
  const rollToColor = (roll: number): string => {
    if (roll >= 1 && roll <= 7) return "red";
    if (roll >= 8 && roll <= 14) return "black";
    if (roll == 15 || roll == 16) return "bait";
    return "gold";
  };
  const imagePath =
    settings.eventMode === "xmas"
      ? `https://cdn.csgold.bet/assets/v2/roulette/xmas/${rollToColor(entry).toLowerCase()}.svg`
      : `${getImagePath(entry)}`;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, x: 20 }}
      animate={{ opacity: 1, scale: 1, x: 0 }}
      transition={{ duration: 0.2, delay: index * 0.05 }}
      key={`entry-${index}`}
      className={twMerge("flex h-8 w-8 items-center justify-center")}
    >
      <Image
        width={32}
        height={32}
        className="size-[32px]"
        src={imagePath}
        alt={`${rollToColor(entry)} circle`}
      />
    </motion.div>
  );
}
