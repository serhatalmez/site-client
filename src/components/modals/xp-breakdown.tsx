"use client";

import Image from "next/image";
import React from "react";
import { twMerge } from "tailwind-merge";
import { useShallow } from "zustand/react/shallow";

import { Modal } from "@/components/modal";
import { Button } from "@/components/ui/button";
import type { IXPBreakdownItem, LevelInfo } from "@/constants/level";
import { levelData } from "@/constants/level";
import { useModalStore } from "@/features/modal/store";
import { EModalType } from "@/features/modal/types";

const TableHeader = ({ levelNumber }: { levelNumber: number }) => (
  <div className="flex h-16 w-28 flex-col items-center justify-center rounded-md bg-gold-main text-[8px] text-black sm:text-[10px] md:text-xs lg:text-sm">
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
      "flex h-16 w-28 flex-col items-center justify-center rounded-md border border-gray-b bg-gray-secondary text-white/50",
      "text-[10px] sm:text-xs md:text-sm lg:text-base",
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
      "flex h-16 w-28 items-center justify-center rounded-md border border-gray-b bg-gray-secondary text-white/50",
      "text-[10px] sm:text-xs md:text-sm lg:text-base",
      className,
    )}
  >
    {children}
  </div>
);

const XPBreakdown = () => {
  const { openedModals, toggleModal } = useModalStore(
    useShallow((state) => ({
      openedModals: state.openedModals,
      toggleModal: state.toggleModal,
    })),
  );
  const [data, setData] = React.useState<IXPBreakdownItem[]>([]);
  const [currentPage, setCurrentPage] = React.useState(0);
  const levelsPerPage = 5;
  const totalPages = 4;

  React.useEffect(() => {
    const transformedData = transformLevelData(levelData);
    setData(transformedData);
  }, []);

  const transformLevelData = (levels: LevelInfo[]): IXPBreakdownItem[] => {
    const tierGroups = levels.reduce(
      (acc: { [key: string]: LevelInfo[] }, level) => {
        const tierKey = level.Tier;
        if (!acc[tierKey]) {
          acc[tierKey] = [];
        }
        acc[tierKey].push(level);
        return acc;
      },
      {},
    );

    return Object.entries(tierGroups).map(
      ([tier, tierLevels]): IXPBreakdownItem => {
        const levelBreakdowns = tierLevels.map((level) => ({
          keys: level.Reward,
          xp: level.XP,
          isEmpty: false,
        }));

        const emptySlots = 20 - levelBreakdowns.length;
        for (let i = 0; i < emptySlots; i++) {
          levelBreakdowns.push({ keys: 0, xp: 0, isEmpty: true });
        }

        return {
          rank: tier,
          obtainLevel: tierLevels[0].Level,
          levels: levelBreakdowns,
        };
      },
    );
  };

  const getCurrentPageLevels = () => {
    const start = currentPage * levelsPerPage;
    const end = start + levelsPerPage;
    return Array.from({ length: 20 }, (_, i) => i + 1).slice(start, end);
  };

  const getPageTitle = (pageNumber: number) => {
    const start = pageNumber * levelsPerPage + 1;
    const end = start + levelsPerPage - 1;
    return `Levels ${start}-${end}`;
  };

  return (
    <Modal
      className="flex w-[560px] flex-col items-center justify-center overflow-hidden rounded-xl border border-gray-secondary bg-gray-main"
      isOpen={openedModals.XP_BREAKDOWN === true}
      onClose={() => toggleModal(EModalType.XP_BREAKDOWN, "close")}
      showHeader={false}
    >
      <div className="flex w-full flex-col">
        <div className="z-10 flex flex-col items-center justify-between gap-2 p-4">
          <span className="text-sm font-bold capitalize sm:text-base md:text-lg lg:text-xl">
            XP Breakdown
          </span>
          <div className="flex flex-wrap justify-center gap-2 rounded-lg">
            {Array.from({ length: totalPages }, (_, i) => (
              <Button
                key={i}
                variant="secondary"
                size="sm"
                className="px-2 py-1 text-[10px] sm:text-xs md:text-sm"
                onClick={() => setCurrentPage(i)}
                disabled={currentPage === i}
              >
                {getPageTitle(i)}
              </Button>
            ))}
            <Button
              variant="secondary"
              size="sm-icon"
              className="px-2 py-1 text-[10px] sm:text-xs md:text-sm"
              onClick={() => toggleModal(EModalType.XP_BREAKDOWN, "close")}
            >
              <span className="text-white">X</span>
            </Button>
          </div>
        </div>

        <div className="flex w-full flex-col gap-2 overflow-x-auto p-4">
          <div>
            <div className="flex w-full gap-2">
              <RankCell className="bg-gold-main text-black">Rank</RankCell>
              <RankCell className="bg-gold-main text-black">
                Obtain Level
              </RankCell>
              {getCurrentPageLevels().map((level) => (
                <TableHeader key={level} levelNumber={level} />
              ))}
            </div>
            {data.map((item, index) => (
              <div className="mt-4 flex w-full gap-2" key={index}>
                <RankCell className="justify-start">
                  <div className="flex items-center gap-2 px-4">
                    <span>
                      <Image
                        src={`/assets/v2/ICONS/${item.rank.toLowerCase()}.webp`}
                        alt={item.rank}
                        width={20}
                        height={20}
                        className="size-5"
                      />
                    </span>
                    <span className="truncate">{item.rank}</span>
                  </div>
                </RankCell>
                <RankCell>{item.obtainLevel}</RankCell>
                {item.rank.toLowerCase() === "emperor" ? (
                  <>
                    <TableCell
                      keys={item.levels[0].keys}
                      xp={item.levels[0].xp}
                    />
                    {Array(4)
                      .fill(0)
                      .map((_, idx) => (
                        <TableCell
                          key={idx}
                          keys={0}
                          xp={0}
                          className="text-transparent"
                        />
                      ))}
                  </>
                ) : (
                  item.levels
                    .slice(
                      currentPage * levelsPerPage,
                      currentPage * levelsPerPage + levelsPerPage,
                    )
                    .map((level, index) => (
                      <TableCell
                        key={index}
                        keys={level.keys}
                        xp={level.xp}
                        className={level.isEmpty ? "text-transparent" : ""}
                      />
                    ))
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Modal>
  );
};

export { XPBreakdown };
