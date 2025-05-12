"use client";

import { memo } from "react";

import type { IRouletteHeaderProps } from "@/app/spin/constants/types";
import { useDeviceSize } from "@/features/app/hooks/useMobile";

import SpinHeaderButtons from "./header-buttons";
import HeaderHistoryTile from "./header-history-tile";
import Last100 from "./last-100";

const HistorySection = memo(
  ({ history, isMobile }: { history: number[]; isMobile: boolean }) => {
    const shownHistory = isMobile
      ? [...history].reverse().slice(-7)
      : [...history].reverse();

    return (
      <div className="flex w-full items-center justify-center gap-4">
        <div className="text-sm font-semibold text-light-3">Previous Rolls</div>
        <div className="flex items-center justify-center gap-1">
          {shownHistory.map((entry, index) => (
            <HeaderHistoryTile
              key={`entry-${index}`}
              entry={entry}
              index={index}
              active={index === shownHistory.length - 1}
            />
          ))}
        </div>
      </div>
    );
  },
);

HistorySection.displayName = "HistorySection";

const Header = ({ history, counts, round }: IRouletteHeaderProps) => {
  const { isMobile } = useDeviceSize();

  return (
    <div className="mt-8 flex w-full items-center justify-center gap-12 max-lg:hidden">
      <Last100 counts={counts} />

      <div className="flex w-fit items-center justify-center">
        <HistorySection history={history} isMobile={isMobile} />
      </div>

      <SpinHeaderButtons round={round} />
    </div>
  );
};

export { Header, HistorySection };
