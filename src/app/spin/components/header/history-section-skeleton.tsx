"use client";

import { memo } from "react";

const HistoryTileSkeleton = memo(({ index }: { index: number }) => (
  <div className="flex size-8 items-center justify-center">
    <div className="size-8 animate-pulse rounded-full bg-dark-1" />
  </div>
));

HistoryTileSkeleton.displayName = "HistoryTileSkeleton";

interface HistorySectionSkeletonProps {
  isMobile?: boolean;
  count?: number;
}

export const HistorySectionSkeleton = memo(
  ({ isMobile = false, count }: HistorySectionSkeletonProps) => {
    const skeletonCount = count ?? (isMobile ? 7 : 10);

    return (
      <>
        <div className="flex w-full items-center justify-center gap-4">
          <div className="text-sm font-semibold text-light-3">
            Previous Rolls
          </div>
          <div className="flex items-center justify-center gap-1">
            {Array.from({ length: skeletonCount }, (_, index) => (
              <HistoryTileSkeleton
                key={`history-skeleton-${index}`}
                index={index}
              />
            ))}
          </div>
        </div>
      </>
    );
  },
);

HistorySectionSkeleton.displayName = "HistorySectionSkeleton";
