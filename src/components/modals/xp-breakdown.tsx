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
import { LevelInfo } from "@/types/level";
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
        const tierKey = level.tier;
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
          keys: level.keysAmount,
          XP: level.xp,
          isEmpty: false,
        }));

        const emptySlots = 20 - levelBreakdowns.length;
        for (let i = 0; i < emptySlots; i++) {
          levelBreakdowns.push({ keys: 0, XP: 0, isEmpty: true });
        }

        return {
          rank: tier,
          obtainLevel: tierLevels[0].level,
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
      className="flex !max-w-fit flex-col items-center justify-center overflow-hidden rounded-xl border border-dark-1 bg-dark-2"
      isOpen={isOpen}
      onClose={closeModal}
      showHeader={false}
    >
      <div className="flex w-full flex-col">
        <div className="z-10 flex w-full items-center justify-between gap-2">
          <span className="text-sm font-bold capitalize sm:text-base md:text-lg lg:text-xl">
            XP Breakdown
          </span>

          <div className="flex items-center gap-2">
            <Select
              value={currentPage.toString()}
              onValueChange={(value) => setCurrentPage(Number(value))}
            >
              <SelectTrigger className="shadow-gray h-full w-32 bg-dark-1 !text-foreground max-md:hidden">
                <SelectValue>{getPageTitle(currentPage)}</SelectValue>
              </SelectTrigger>
              <SelectContent className="shadow-gray bg-dark-1">
                {Array.from({ length: totalPages }, (_, i) => i).map((page) => (
                  <SelectItem key={page} value={page.toString()}>
                    {getPageTitle(page)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button
              variant="secondary"
              size="sm-icon"
              className=""
              onClick={() => closeModal()}
            >
              <span className="text-foreground">X</span>
            </Button>
          </div>
        </div>

        <div className="flex w-full flex-col gap-2 overflow-x-auto">
          <div>
            <div className="flex w-full gap-2 pt-2">
              <RankCell className="border-none bg-transparent text-[#858A99]">
                Rank
              </RankCell>
              <RankCell className="border-none bg-transparent text-[#858A99]">
                Obtain Level
              </RankCell>
              {getCurrentPageLevels().map((level) => (
                <TableHeader key={level} levelNumber={level} />
              ))}
            </div>
            {data.map((item, index) => (
              <div className="mt-4 flex w-full gap-2" key={index}>
                <RankCell className="justify-center">
                  <div className="flex items-center gap-2 px-4">
                    <span>
                      <Image
                        src={`https://cdn.csgold.bet/assets/v2/ICONS/${item.rank.toLowerCase()}.webp`}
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
                      xp={item.levels[0].XP}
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
                        xp={level.XP}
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

export default XPBreakdown;
