"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import { fetchInfoUser } from "@/app/rewards/api/rewards-api";
import { RAKEBACK_IMAGES } from "@/app/rewards/components/case-display";
import { Icons } from "@/constants/icons";
import type {
  RewardsInfoResponse,
  TPrizePoolType,
} from "@/features/battles/types";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import { cn } from "@/lib/utils";

import { Button } from "./ui/button";

interface RewardsDropDownProps {
  dropDownOpen: boolean;
  className?: string;
  closeDropDown?: () => void;
  onMouseLeave?: () => void;
}

const CASE_TYPES: TPrizePoolType[] = ["daily", "weekly", "monthly"];

const RewardsDropDown = ({
  dropDownOpen,
  closeDropDown,
  className,
  onMouseLeave,
}: RewardsDropDownProps) => {
  const [rewardsInfo, setRewardsInfo] = useState<RewardsInfoResponse | null>(
    null,
  );

  const inspectRewardCaseModal = useModal(EModalType.INSPECT_REWARD_CASE);

  const fetchRewards = async () => {
    // console.log("Fetching rewards info...");
    const response = await fetchInfoUser();
    setRewardsInfo(response.data);
  };

  useEffect(() => {
    try {
      if (dropDownOpen) {
        fetchRewards();
      }
    } catch (error) {
      // console.error("Failed to fetch rewards info:", error);
    }
  }, [dropDownOpen]);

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
    <div
      className={cn(
        "fixed z-[9999] md:w-[300px] w-full mt-2 overflow-hidden transition-all duration-300 flex-col border-light-5 rounded bg-dark-2 text-white shadow-lg",
        className,
        onMouseLeave ? onMouseLeave : undefined,
        dropDownOpen ? "h-[150px] border " : "h-0",
      )}
    >
      <div className="hide-scrollbar flex w-full flex-col">
        {CASE_TYPES.map((type, index) => {
          if (!rewardsInfo?.rakeCases[type]) return null;

          const isLast = index === CASE_TYPES.length - 1;
          const caseInfo = rewardsInfo.rakeCases[type];
          const isClaimable =
            caseInfo.timer && new Date(caseInfo.timer).getTime() <= Date.now();
          const caseLabel =
            type.charAt(0).toUpperCase() + type.slice(1) + " Case";

          return (
            <div
              key={type}
              className={`flex w-full items-center justify-between bg-dark-2 p-2 pb-2.5 ${!isLast ? "border-b border-light-5" : ""}`}
            >
              <div className="flex items-center gap-2">
                <Image
                  src={RAKEBACK_IMAGES[type]}
                  alt={`${caseLabel}`}
                  width={36}
                  height={24}
                />

                <span className="text-sm font-semibold text-light-3">
                  {caseLabel}
                </span>
              </div>

              <Button
                onClick={() => {
                  if (!rewardsInfo) return;

                  const poolInfo = rewardsInfo.rakeCases[type];
                  if (!poolInfo || !poolInfo.rakeCase) return;

                  inspectRewardCaseModal.openModal({
                    response: {
                      success: true,
                      data: {
                        rakeCase: poolInfo.rakeCase,
                        timer: poolInfo.timer,
                        poolType: type,
                      },
                    },
                    rank: null,
                    inspecting: false,
                  });

                  fetchRewards();
                  closeDropDown?.();
                }}
                variant={"green"}
                size={"sm"}
                disabled={!isClaimable}
                className={cn({ "w-24": !isClaimable })}
              >
                {isClaimable ? (
                  "Claim"
                ) : (
                  <div className="flex w-24 items-center">
                    <Icons.Clock className="mr-1 size-4" />
                    <span className="flex-1 text-center font-semibold tabular-nums">
                      {formatTimeRemaining(caseInfo.timer)}
                    </span>
                  </div>
                )}
              </Button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export { RewardsDropDown };
