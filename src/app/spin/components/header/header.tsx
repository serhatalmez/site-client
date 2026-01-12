"use client";

import { Trans } from "@lingui/react/macro";
import { memo } from "react";

import { useDeviceSize } from "@/features/app/hooks/useMobile";
import type { RouletteRound } from "@/features/spin/types";

import SpinHeaderButtons from "./header-buttons";
import HeaderHistoryTile from "./header-history-tile";
import { HistorySectionSkeleton } from "./history-section-skeleton";
import Last100 from "./last-100";

const HistorySection = memo(
  ({
    history,
    isMobile,
    isLoading = false,
  }: {
    history: number[];
    isMobile: boolean;
    isLoading?: boolean;
  }) => {
    if (isLoading) {
      return <HistorySectionSkeleton isMobile={isMobile} />;
    }

    const shownHistory = isMobile
      ? [...history].reverse().slice(-7)
      : [...history].reverse();

    return (
      <>
        <div className="flex w-full items-center justify-center gap-4">
          <div className="text-sm font-medium text-themeC-1">
            <Trans id="spin.history.previousRolls">Previous Rolls</Trans>
          </div>
          <div className="flex items-center justify-center gap-1">
            {shownHistory.map((entry, index) => (
              <div
                key={`entry-${entry}-${index}`}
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

const Header = ({
  history,
  counts,
  round,
  isLoading = false,
}: {
  history: number[];
  counts: Record<string, number>;
  round: RouletteRound;
  isLoading?: boolean;
}) => {
  const { isMobile } = useDeviceSize();

  return (
    <div className="mt-8 flex w-full items-center justify-center gap-12 max-lg:hidden">
      <Last100 counts={counts} isLoading={isLoading} />

      <div className="flex w-fit items-center justify-center">
        <HistorySection
          history={history}
          isMobile={isMobile}
          isLoading={isLoading}
        />
      </div>

      {/* <SpinHeaderButtons round={round} /> */}
    </div>
  );
};

export { Header, HistorySection };

