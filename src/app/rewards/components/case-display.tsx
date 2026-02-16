import { Trans } from "@lingui/react/macro";
import Image from "next/image";
import React from "react";

import { Button } from "@/components/ui/button";

import { RAKEBACK_IMAGES } from "@/features/rewards/constants";
import Coin from "@/icons/coin.svg";
import Search from "@/icons/search.svg";
import Locked from "@/icons/tier_locked.svg";
import { DailyCaseRiskType } from "@/features/battles/types";

interface DailyCasesDisplayProps {
  handleClaimRakeCase: (type: DailyCaseRiskType) => void;
  bonusCases: Record<
    DailyCaseRiskType,
    { redeemable: number; timer: string } | null
  > | null;
}

const DailyCasesDisplay: React.FC<DailyCasesDisplayProps> = ({
  bonusCases,
  handleClaimRakeCase,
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
        const rakeCase = bonusCases?.[type];

        const isLocked = (() => {
          if (!rakeCase?.timer) return true;

          const timerTimestamp = new Date(rakeCase.timer).getTime();

          return timerTimestamp > Date.now();
        })();

        return (
          <div
            key={type}
            className="relative flex w-full max-w-[400px] flex-row items-center rounded-lg bg-dark-1 p-4 h-full"
          >
            <div className="mr-6 flex w-32 flex-none items-center justify-center">
              <Image
                src={RAKEBACK_IMAGES[type]}
                alt={`${titles[type]} Rake Case`}
                width={134}
                height={95}
                className="object-contain"
                priority
                draggable={false}
                unoptimized
              />
            </div>

            <div className="flex flex-1 flex-col gap-4">
              <h2 className="font-semibold text-white">{titles[type]}</h2>

              <div className="flex w-full max-w-[240px] flex-col gap-2 mt-auto">
                <div className="flex w-full flex-row gap-2">
                  <Button
                    onClick={() => handleClaimRakeCase(type)}
                    disabled={isLocked || (rakeCase?.redeemable ?? 0) < 0.01}
                    className="flex-1"
                  >
                    {isLocked ? (
                      <>
                        <Locked className="size-4 mr-2" />
                        {rakeCase?.timer
                          ? formatTimeRemaining(rakeCase.timer)
                          : "00:00"}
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
