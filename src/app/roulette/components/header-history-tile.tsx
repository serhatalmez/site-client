"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { twMerge } from "tailwind-merge";
import { useShallow } from "zustand/react/shallow";

import { useAppStore } from "@/features/app/store";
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
  const { isMobile } = useAppStore(
    useShallow((state) => ({ isMobile: state.isMobile })),
  );

  const rollToColor = (roll: number): string => {
    if (roll >= 1 && roll <= 7) return "red";
    if (roll >= 8 && roll <= 14) return "black";
    return "gold";
  };

  const rollToBgColor = (roll: number): string => {
    if (roll >= 1 && roll <= 7) return "bg-white-card border";
    if (roll >= 8 && roll <= 14) return "bg-dark-card border !border-white/80";
    return "bg-gold-card border border border-gold-main";
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, x: 20 }}
      animate={{ opacity: 1, scale: 1, x: 0 }}
      transition={{ duration: 0.2, delay: index * 0.05 }}
      key={`entry-${index}`}
      className={twMerge(
        "flex h-8 w-8 items-center justify-center rounded-sm brightness-[0.6]",
        rollToBgColor(entry),
        active && "brightness-[0.9]",
      )}
    >
      <Image
        width={isMobile ? 10 : 16}
        height={isMobile ? 10 : 16}
        className="inner-image-roulette"
        src={
          settings.eventMode === "xmas"
            ? `/assets/v2/roulette/xmas/${rollToColor(entry).toLowerCase()}.svg`
            : `/assets/v2/roulette/${rollToColor(entry).toLowerCase()}.svg`
        }
        alt={`${rollToColor(entry)} circle`}
      />
    </motion.div>
  );
}
