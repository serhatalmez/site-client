"use client";

import Image from "next/image";

import { settings } from "@/utils/settings";

import { getImagePath } from "../helpers/utils";

export default function HeaderHistoryTile({ entry }: { entry: number }) {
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
    <Image
      width={32}
      height={32}
      className="size-[32px]"
      src={imagePath}
      alt={`${rollToColor(entry)} circle`}
      draggable={false}
      unoptimized
    />
  );
}
