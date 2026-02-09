"use client";

import Image from "next/image";
import React from "react";
import { twMerge } from "tailwind-merge";

import { Modal } from "@/components/modal";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { IXPBreakdownItem } from "@/features/app/constants/level";
import { levelData } from "@/features/app/constants/level";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import { cn } from "@/lib/utils";
import { LevelInfo } from "@/types/level";
import { rankToColor } from "@/utils/role-to-color";
const TableHeader = ({ levelNumber }: { levelNumber: number }) => (
  <div className="flex h-14 w-32 min-w-32 max-w-32 flex-col items-center justify-center rounded-md text-xs text-[#858A99] md:text-xs lg:text-sm">
    <div>Level {levelNumber}</div>
    <div>Max XP</div>
  </div>
);

const formatNumber = (num: number): string => {
  if (num === 0) return "0";
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + "M";
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + "K";
  }
  return num.toString();
};

const TableCell = ({
  keys,
  xp,
  className,
}: {
  keys: number;
  xp: number;
  className?: string;
}) => (
  <div
    className={twMerge(
      "flex h-14 w-32 min-w-32 max-w-32 flex-col items-center justify-center rounded-md border border-gray-b bg-dark-1 text-[#858A99]",
      "text-xs md:text-xs lg:text-sm",
      className,
    )}
  >
    <div>{keys} Keys</div>
    <div>{formatNumber(xp)} XP</div>
  </div>
);

const RankCell = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div
    className={twMerge(
      "flex h-14 w-36 min-w-36 max-w-36 items-center justify-center rounded-md border border-gray-b bg-dark-1 text-[#858A99]",
      "text-xs md:text-xs lg:text-sm",
      className,
    )}
  >
    {children}
  </div>
);

const XPBreakdown = () => {
  const { isOpen, closeModal } = useModal(EModalType.XP_BREAKDOWN);
  const [data, setData] = React.useState<IXPBreakdownItem[]>([]);

  React.useEffect(() => {
    const transformedData = transformLevelData(levelData);
    setData(transformedData);
  }, []);

  const transformLevelData = (levels: LevelInfo[]): IXPBreakdownItem[] => {
    // group all levels by their tier
    const tierMap: Record<string, LevelInfo[]> = {};
    levels.forEach((level) => {
      if (!tierMap[level.tier]) {
        tierMap[level.tier] = [];
      }
      tierMap[level.tier].push(level);
    });

    // transform the grouped data into the desired format
    const breakdown: IXPBreakdownItem[] = Object.entries(tierMap).map(
      ([tier, levels]) => {
        const sortedLevels = levels.sort((a, b) => a.level - b.level);
        const firstLevel = sortedLevels[0];
        const lastLevel = sortedLevels[sortedLevels.length - 1];
        return {
          rank: tier,
          levelRange: {
            firstLevel: firstLevel.level,
            lastLevel: lastLevel.level,
          },
          xpRange: {
            firstXp: firstLevel.xp,
            lastXp: lastLevel.xp,
          },
          levels: sortedLevels,
        };
      },
    );

    return breakdown;
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={closeModal}
      title="XP Breakdown"
      className="max-w-[755px] max-h-[80vh] overflow-scroll"
    >
      <div className="flex w-full flex-col gap-4">
        <span className="text-xs text-light-3 font-medium">
          A small description of how verifying the results and stuff like that
          works. A small description of how verifying the results and stuff like
          that works
        </span>
        <div className="flex flex-col bg-dark-3 rounded-lg overflow-scroll max-h-[60vh]">
          {/* table header */}
          <div className="grid grid-cols-5 text-xs font-medium text-light-3">
            <div className="col-span-1 px-6 py-3">Tier</div>
            <div className="col-span-1 py-3">Level</div>
            <div className="col-span-2 py-3">Total XP</div>
            <div className="col-span-1 text-right px-6 py-3">Keys</div>
          </div>
          {data.map((item, index) => (
            <div
              key={index}
              className={
                "grid grid-cols-5 items-center text-sm text-light-2 cursor-pointer bg-dark-2 transition-colors font-semibold"
              }
              onClick={() => {
                const element = document.getElementById(`accordion-${index}`);
                if (element) {
                  element.classList.toggle("hidden");
                }
              }}
            >
              <div
                className="col-span-1 px-6 py-3 flex items-center gap-2"
                style={{
                  color: rankToColor(item.rank),
                }}
              >
                <Image
                  src={`/assets/ranks/${item.levelRange.firstLevel}.webp`}
                  alt={item.rank}
                  width={18}
                  height={18}
                  objectFit="contain"
                />
                {item.rank}
              </div>
              <div className="col-span-1 py-3">{`${item.levelRange.firstLevel}-${item.levelRange.lastLevel}`}</div>
              <div className="col-span-2 py-3">
                {formatNumber(item.xpRange.firstXp)} -{" "}
                {formatNumber(item.xpRange.lastXp)}
              </div>
              <div className="col-span-1 text-right px-6 py-3">
                {item.levels.reduce((acc, level) => acc + level.keysAmount, 0)}{" "}
                Keys
              </div>
              <div id={`accordion-${index}`} className="col-span-5 hidden">
                <div className="flex flex-col">
                  {item.levels.map((level) => (
                    <div
                      key={level.level}
                      className="grid grid-cols-5 items-center text-sm text-light-2 font-semibold bg-dark-3"
                    >
                      <div
                        className="col-span-1 px-6 py-3 flex items-center gap-2"
                        style={{ color: rankToColor(item.rank) }}
                      >
                        <Image
                          src={`/assets/ranks/${level.level}.webp`}
                          alt={item.rank}
                          width={18}
                          height={18}
                          objectFit="contain"
                        />
                        {item.rank}
                      </div>
                      <div className="col-span-1 py-3">{level.level}</div>
                      <div className="col-span-2 py-3">
                        {formatNumber(level.xp)} XP
                      </div>
                      <div className="col-span-1 text-right px-6 py-3 font-bold">
                        {level.keysAmount} Keys
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Modal>
  );
};

export default XPBreakdown;
