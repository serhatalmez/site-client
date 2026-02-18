import { Trans } from "@lingui/react/macro";
import Image from "next/image";
import React from "react";

import { Button } from "@/components/ui/button";

import Locked from "@/icons/tier_locked.svg";
import Search from "@/icons/search.svg";
import Bolt from "@/icons/bolt.svg";
import { DailyCaseRiskType } from "@/features/battles/types";
import { DAILY_CASE_IMAGES } from "@/features/rewards/constants";
import { cn } from "@/lib/utils";

interface DailyCasesDisplayProps {
  handleClaimCase: (type: DailyCaseRiskType) => void;
  handleInspectCase: (type: DailyCaseRiskType) => void;
  redeemable: number;
  timer: number | null;
}

const DailyCasesDisplay: React.FC<DailyCasesDisplayProps> = ({
  redeemable,
  timer,
  handleClaimCase,
  handleInspectCase,
}) => {
  const titles = {
    low: <Trans id="rewards.case.low">Low</Trans>,
    medium: <Trans id="rewards.case.medium">Medium</Trans>,
    high: <Trans id="rewards.case.high">High</Trans>,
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
    <div className="mx-auto mb-8 flex w-full flex-col items-center justify-center gap-4 tablet:flex-row tablet:gap-2 desktop:gap-4">
      {(["low", "medium", "high"] as DailyCaseRiskType[]).map((type) => {
        const isLocked = (() => {
          if (!timer && timer !== 0) return true; // If timer is null or undefined, consider it locked

          const timerTimestamp = new Date(timer).getTime();
          return timerTimestamp > Date.now();
        })();

        return (
          <div
            key={type}
            className="relative flex w-full md:max-w-[400px] flex-row items-center rounded-lg bg-dark-1 p-4 pr-6 h-full"
          >
            <div className="mr-6 flex w-32 flex-none items-center justify-center">
              <Image
                src={DAILY_CASE_IMAGES[type]}
                alt={`${titles[type]}`}
                width={134}
                height={134}
                priority
                draggable={false}
                unoptimized
              />
            </div>

            <div className="flex flex-1 flex-col gap-4 h-full py-3">
              <div className="flex w-full items-center justify-between">
                <div className="flex items-center gap-2">
                  <Bolt
                    className={cn("size-3.5", {
                      "text-green-1": type === "low",
                      "text-yellow-1": type === "medium",
                      "text-red-1": type === "high",
                    })}
                  />
                  <h2 className="font-semibold text-white">
                    {titles[type]} Risk
                  </h2>
                </div>
                <Button variant="link" onClick={() => handleInspectCase(type)}>
                  <Search />
                </Button>
              </div>

              <div className="flex w-full max-w-[240px] flex-col gap-2 mt-auto">
                <div className="flex w-full flex-row gap-2">
                  <Button
                    onClick={() => handleClaimCase(type)}
                    disabled={isLocked || redeemable < 0.01}
                    className="flex-1"
                  >
                    {isLocked ? (
                      <>
                        <Locked className="size-4 mr-2" />
                        {timer ? formatTimeRemaining(timer.toFixed()) : "00:00"}
                      </>
                    ) : (
                      <Trans id="rewards.case.claim">Claim</Trans>
                    )}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default DailyCasesDisplay;
