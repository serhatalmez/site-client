"use client";

import { Trans } from "@lingui/react/macro";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import React, { useEffect } from "react";
import toast from "react-hot-toast";

import { fetchInfoUser } from "@/app/rewards/api/rewards-api";
import { RAKEBACK_IMAGES } from "@/app/rewards/components/case-display";
import type { TPrizePoolType } from "@/features/battles/types";
import { EModalType } from "@/features/modal/types";
import {
  MINIMUM_RAKEBACK_BALANCE,
  REWARDS_QUERY_KEYS,
} from "@/features/reward/constants";
import { useModal } from "@/hooks/useModal";
import Clock from "@/icons/clock.svg";
import { cn } from "@/lib/utils";

import { RewardsDropdownSkeleton } from "./rewards-dropdown-skeleton";
import { Button } from "./ui/button";

interface RewardsDropDownProps {
  dropDownOpen: boolean;
  className?: string;
  closeDropDown?: () => void;
  onMouseLeave?: () => void;
}

const CASE_TYPES: TPrizePoolType[] = ["daily", "weekly", "monthly"];

const CASE_TYPE_LABELS: Record<TPrizePoolType, React.ReactNode> = {
  daily: <Trans id="rewards.case.label.daily">Daily Case</Trans>,
  weekly: <Trans id="rewards.case.label.weekly">Weekly Case</Trans>,
  monthly: <Trans id="rewards.case.label.monthly">Monthly Case</Trans>,
};

const RewardsDropDown = ({
  dropDownOpen,
  closeDropDown,
  className,
  onMouseLeave,
}: RewardsDropDownProps) => {
  const inspectRewardCaseModal = useModal(EModalType.INSPECT_REWARD_CASE);

  const { data: rewardsResponse, isLoading } = useQuery({
    queryKey: [REWARDS_QUERY_KEYS.REWARDS_INFO],
    queryFn: fetchInfoUser,
    enabled: dropDownOpen,
    staleTime: 1000 * 60 * 2,
    refetchOnWindowFocus: true,
  });

  useEffect(() => {
    const handleWindowBlur = () => {
      if (inspectRewardCaseModal.isOpen) {
        inspectRewardCaseModal.closeModal();
      }
    };

    window.addEventListener('blur', handleWindowBlur);
    
    return () => {
      window.removeEventListener('blur', handleWindowBlur);
    };
  }, [inspectRewardCaseModal]);

  const rewardsInfo = rewardsResponse?.data || null;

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

  const depositCasesWithKeys =
    rewardsInfo?.depositCases?.filter(
      (depositCase) => (depositCase.keysAmount ?? 0) > 0,
    ) || [];

  const rakeCases = CASE_TYPES.filter((type) => rewardsInfo?.rakeCases[type]);

  // Show skeleton loader when loading
  if (isLoading || !rewardsInfo) {
    return (
      <RewardsDropdownSkeleton
        dropDownOpen={dropDownOpen}
        className={className}
        onMouseLeave={onMouseLeave}
        depositCasesCount={2}
        rakeCasesCount={3}
      />
    );
  }

  return (
    <div
      className={cn(
        "fixed z-[9999] md:w-[300px] w-full mt-2 overflow-hidden transition-all duration-300 flex-col border-light-5 rounded bg-dark-2 text-white shadow-lg",
        className,
        onMouseLeave ? onMouseLeave : undefined,
        dropDownOpen ? `border` : "h-0",
      )}
    >
      <div className="hide-scrollbar flex w-full flex-col ">
        {depositCasesWithKeys.map((case_, _index) => {
          return (
            <div
              key={`deposit-${case_.id}`}
              className={`flex w-full items-center justify-between border-b border-light-5 bg-dark-2 p-2 pb-2.5`}
            >
              <div className="flex items-center gap-2">
                <Image
                  src={case_.imageUrl || "/placeholder-image.png"}
                  alt={case_.name}
                  width={36}
                  height={26}
                  className=" scale-[1.55]"
                />
                <span className="text-sm font-semibold text-light-3">
                  {case_.name}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  onClick={() => {
                    if (!rewardsInfo) return;
                    closeDropDown?.();
                    inspectRewardCaseModal.openModal({
                      response: {
                        success: true,
                        data: {
                          skins: case_.skins || case_.items || [],
                          caseInfo: {
                            id: case_.id,
                            name: case_.name,
                            imageUrl: case_.imageUrl,
                            price: 0.2,
                          },
                        },
                      },
                      inspecting: false,
                      keys: case_.keysAmount || 0,
                      isDepositCase: true,
                      depositCaseName: case_.name,
                      depositCaseImage: case_.imageUrl,
                    });
                  }}
                  variant={"green"}
                  size={"sm"}
                  disabled={!case_.keysAmount || case_.keysAmount === 0}
                >
                  <Trans id="rewards.drop.claim">Claim</Trans>
                </Button>
              </div>
            </div>
          );
        })}

        {rakeCases.map((type, index) => {
          if (!rewardsInfo?.rakeCases[type]) return null;

          const isLast = index === rakeCases.length - 1;
          const caseInfo = rewardsInfo.rakeCases[type];
          const isClaimable =
            caseInfo.timer && new Date(caseInfo.timer).getTime() <= Date.now();
          const caseLabel = CASE_TYPE_LABELS[type];

          return (
            <div
              key={`rake-${type}`}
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
                  closeDropDown?.();
                  const poolInfo = rewardsInfo.rakeCases[type];
                  if (!poolInfo || !poolInfo.rakeCase) return;
                  if (poolInfo.redeemable <= MINIMUM_RAKEBACK_BALANCE) {
                    return toast.error(
                      <Trans id="rewards.drop.minimumBalance">
                        You need to have at least {MINIMUM_RAKEBACK_BALANCE} in
                        your rakeback balance to claim this case.
                      </Trans>,
                    );
                  }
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
                }}
                variant={"green"}
                size={"sm"}
                disabled={!isClaimable}
                className={cn({ "w-24": !isClaimable })}
              >
                {isClaimable ? (
                  <Trans id="rewards.action.drop.claim">Claim</Trans>
                ) : (
                  <div className="flex w-24 items-center">
                    <Clock className="mr-1 size-4" />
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
