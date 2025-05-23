import Image from "next/image";
import React from "react";

import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";
import type { PrizePoolInfo, TPrizePoolType } from "@/features/battles/types";

interface CaseDisplayProps {
  handleInspectRakeCase: (type: TPrizePoolType) => void;
  handleOpenRakeCase: (type: TPrizePoolType) => void;
  rakeCases?: {
    daily?: PrizePoolInfo;
    weekly?: PrizePoolInfo;
    monthly?: PrizePoolInfo;
  };
}

export const RAKEBACK_IMAGES = {
  daily: "/assets/rewards/daily-rake.png",
  weekly: "/assets/rewards/weekly-rake.png",
  monthly: "/assets/rewards/monthly-rake.png",
} as const;

const CaseDisplay: React.FC<CaseDisplayProps> = ({
  handleInspectRakeCase,
  handleOpenRakeCase,
  rakeCases,
}) => {
  const titles = {
    daily: "Daily",
    weekly: "Weekly",
    monthly: "Monthly",
  };

  const formatTimeRemaining = (timerValue: string): string => {
    const timestamp = new Date(timerValue).getTime();

    const now = Date.now();
    const timeRemaining = timestamp - now;

    if (timeRemaining <= 0) {
      return "0s";
    }

    const seconds = Math.floor(timeRemaining / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (days > 0) {
      return `${days}d ${hours % 24}h`;
    } else if (hours > 0) {
      return `${hours}h ${minutes % 60}m`;
    } else if (minutes > 0) {
      return `${minutes}m ${seconds % 60}s`;
    } else {
      return `${seconds}s`;
    }
  };

  return (
    <>
      <div className="mb-4 flex w-full justify-start">
        <div className="flex items-center gap-2 py-2 text-lg font-bold text-light-2">
          <span className="text-light-2">
            <Icons.Cases />
          </span>
          Rakeback
        </div>
      </div>
      <div className="mx-auto mb-8 flex w-full flex-col items-center justify-center gap-4 md:flex-row md:flex-wrap">
        {(["daily", "weekly", "monthly"] as TPrizePoolType[]).map((type) => {
          const rakeCase = rakeCases?.[type];

          const isLocked = (() => {
            if (!rakeCase?.timer) return true;

            const timerTimestamp = new Date(rakeCase.timer).getTime();

            return timerTimestamp > Date.now();
          })();

          return (
            <div
              key={type}
              className="relative flex h-auto min-h-40 w-full max-w-[400px] flex-row items-center rounded-lg border border-dark-1 bg-dark-2 p-4 shadow-dark-2-box"
            >
              {/* Image section - always on left */}
              <div className="mr-6 flex h-24 w-32 flex-none items-center justify-center">
                <Image
                  src={RAKEBACK_IMAGES[type]}
                  alt={`${titles[type]} Rake Case`}
                  width={134}
                  height={95}
                  className="object-contain"
                  priority
                />
              </div>

              {/* Content section - right side column */}
              <div className="flex flex-1 flex-col gap-4">
                {/* Title row */}
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-semibold text-white">
                    {titles[type]}
                  </h2>
                  <Icons.InfoFilled className="size-4 text-light-2/60" />
                </div>

                {/* Content wrapper with controlled width */}
                <div className="flex w-full max-w-[240px] flex-col gap-2">
                  {/* Buttons row */}
                  <div className="flex w-full flex-row gap-2">
                    <Button
                      size="sm"
                      onClick={() => handleOpenRakeCase(type)}
                      disabled={isLocked}
                      className="flex-1"
                    >
                      Claim
                    </Button>

                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => handleInspectRakeCase(type)}
                      className="z-30 flex-1"
                      disabled={isLocked}
                    >
                      Inspect
                    </Button>
                  </div>

                  {/* Value display row */}
                  <div className="flex h-9 w-full items-center justify-center gap-2 rounded bg-[#13141B] px-4">
                    <span className="text-xs font-semibold text-light-3">
                      Next claim value
                    </span>
                    <span className="text-xs font-semibold text-light-2">
                      |
                    </span>
                    <Icons.Coin className="size-4 text-yellow-500" />
                    <span className="text-xs font-semibold text-light-2">
                      {rakeCase?.redeemable?.toFixed(2) ||
                        rakeCase?.rakeCase?.price?.toFixed(2) ||
                        "0.00"}
                    </span>
                  </div>
                </div>
              </div>

              {isLocked && (
                <div className="absolute left-0 top-0 z-20 flex size-full items-center justify-center rounded-lg bg-dark-2/90">
                  <div className="text-center">
                    <p className="mb-1 text-lg font-bold text-white">
                      Available in
                    </p>
                    <p className="text-2xl font-bold text-yellow-500">
                      {rakeCase?.timer
                        ? formatTimeRemaining(rakeCase.timer)
                        : "00:00:00"}
                    </p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
};

export default CaseDisplay;
