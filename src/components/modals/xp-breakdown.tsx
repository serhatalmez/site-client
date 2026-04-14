"use client";

import Image from "next/image";
import React from "react";

import { Modal } from "@/components/modal";
import type { IXPBreakdownItem } from "@/features/app/constants/level";
import { levelData } from "@/features/app/constants/level";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import { LevelInfo } from "@/types/level";
import { rankToColor } from "@/utils/role-to-color";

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
      className="overflow-scroll md:max-w-[755px]"
    >
      <div className="flex w-full flex-col gap-4">
        {/* <span className="text-xs font-medium text-light-4">
          A small description of how verifying the results and stuff like that
          works. A small description of how verifying the results and stuff like
          that works
        </span> */}
        <div className="flex flex-col overflow-hidden rounded-lg bg-dark-3">
          <div className="max-h-[50vh] overflow-y-auto overflow-x-hidden">
            <div className="sticky top-0 z-10 grid grid-cols-5 rounded-t-lg bg-dark-3 text-xs font-medium text-light-4">
              <div className="col-span-1 px-6 py-3">Tier</div>
              <div className="col-span-1 py-3">Level</div>
              <div className="col-span-2 py-3">Total XP</div>
              <div className="col-span-1 px-6 py-3 text-right">Keys</div>
            </div>
            {data.map((item, index) => (
              <div
                key={index}
                className={
                  "grid cursor-pointer grid-cols-5 items-center bg-dark-2 text-sm font-semibold text-light-2 transition-colors"
                }
                onClick={() => {
                  const element = document.getElementById(`accordion-${index}`);
                  if (element) {
                    element.classList.toggle("hidden");
                  }
                }}
              >
                <div
                  className="col-span-1 flex items-center gap-2 px-6 py-3"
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
                <div className="col-span-1 px-6 py-3 text-right">
                  {item.levels.reduce(
                    (acc, level) => acc + level.keysAmount,
                    0,
                  )}{" "}
                  Keys
                </div>
                <div id={`accordion-${index}`} className="col-span-5 hidden">
                  <div className="flex flex-col">
                    {item.levels.map((level) => (
                      <div
                        key={level.level}
                        className="grid grid-cols-5 items-center bg-dark-3 text-sm font-semibold text-light-2"
                      >
                        <div
                          className="col-span-1 flex items-center gap-2 px-6 py-3"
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
                        <div className="col-span-1 px-6 py-3 text-right font-bold">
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
      </div>
    </Modal>
  );
};

export default XPBreakdown;
