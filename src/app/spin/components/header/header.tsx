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
      <>
        <div className="flex w-full items-center justify-center gap-4">
          <div className="text-sm font-semibold text-light-3">
            Previous Rolls
          </div>
          <div className="flex items-center justify-center gap-1">
            {shownHistory.map((entry, index) => (
              <div
                key={`entry-${index}`}
                className="animate-fadeInScaleSlide flex size-8 items-center justify-center opacity-0"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <HeaderHistoryTile entry={entry} />
              </div>
            ))}
          </div>
        </div>

        <style jsx>{`
          @keyframes fadeInScaleSlide {
            0% {
              opacity: 0;
              transform: scale(0.9) translateX(20px);
            }
            100% {
              opacity: 1;
              transform: scale(1) translateX(0);
            }
          }

          .animate-fadeInScaleSlide {
            animation: fadeInScaleSlide 0.2s ease-out forwards;
          }
        `}</style>
      </>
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
