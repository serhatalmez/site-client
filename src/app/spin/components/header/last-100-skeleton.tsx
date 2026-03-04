"use client";

import { Trans } from "@lingui/react/macro";
import { memo } from "react";

const ColorCounterSkeleton = memo(() => (
  <div className="flex items-center justify-between gap-1.5">
    <div className="size-4 animate-pulse rounded-full bg-dark-1" />
    <div className="h-4 w-6 animate-pulse rounded-sm bg-dark-1" />
  </div>
));

ColorCounterSkeleton.displayName = "ColorCounterSkeleton";

export const Last100Skeleton = memo(() => {
  return (
    <div className="z-50 flex items-center gap-4 rounded-md">
      <div className="text-sm font-semibold text-light-3">
        <Trans id="spin.skeleton.history.last100">Last 100</Trans>
      </div>

      {Array.from({ length: 4 }, (_, index) => (
        <ColorCounterSkeleton key={`counter-skeleton-${index}`} />
      ))}
    </div>
  );
});

Last100Skeleton.displayName = "Last100Skeleton";
