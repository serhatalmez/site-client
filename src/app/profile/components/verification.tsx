/* eslint-disable unused-imports/no-unused-imports */
"use client";
import { Trans } from "@lingui/react/macro";
import SumsubWebSdk from "@sumsub/websdk-react";
import { useQuery } from "@tanstack/react-query";
import React, { useEffect, useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  EKYCLevel,
  EKYCStatus,
  PROFILE_QUERY_KEYS,
} from "@/features/profile/constants";
import { getKYCStatus, getSumsubToken } from "@/features/profile/domain";
import { useModal } from "@/hooks/useModal";
import CoinsDollar from "@/icons/coinsdollar.svg";
import Rewards from "@/icons/rewards.svg";
import Rules from "@/icons/rules.svg";
import Safety from "@/icons/safety.svg";
import TicketYellow from "@/icons/ticketYellow.svg";
import Warning from "@/icons/warning.svg";
import { cn } from "@/lib/utils";

const formatLevel = (level: EKYCLevel) => {
  if (level === EKYCLevel.LEVEL_1) return "Level 1";
  if (level === EKYCLevel.LEVEL_2) return "Level 2";
  if (level === EKYCLevel.LEVEL_3) return "Level 3";
  return "None";
};

const Verification: React.FC = () => {
  const [nextLevel, setNextLevel] = useState(EKYCLevel.LEVEL_1);
  const [level, setLevel] = useState(EKYCLevel.NONE);
  const [isStarted, setIsStarted] = useState(false);

  const nextLevelName = useMemo(() => {
    return formatLevel(nextLevel);
  }, [nextLevel]);

  const { data: kycResponse } = useQuery({
    queryKey: [PROFILE_QUERY_KEYS.GET_KYC_STATUS],
    queryFn: getKYCStatus,
  });

  const {
    data: sumsubToken,
    refetch: fetchSumsubToken,
    isFetching: loading,
  } = useQuery({
    queryKey: [PROFILE_QUERY_KEYS.GET_SUMSUB_TOKEN, { nextLevel }],
    queryFn: () => getSumsubToken({ level: nextLevel }),
    enabled: false,
  });

  const kycStatus = kycResponse?.data.data;

  const isVerified = kycStatus?.status === EKYCStatus.APPROVED;

  const handleStart = async () => {
    if (!kycStatus) return;
    if (!sumsubToken) {
      await fetchSumsubToken();
    }

    if (kycStatus?.status !== EKYCStatus.APPROVED) {
      setIsStarted(true);
    }
  };

  useEffect(() => {
    if (!kycStatus) return;

    if (kycStatus.status === EKYCStatus.APPROVED) {
      if (kycStatus.levelName === EKYCLevel.NONE) {
        setNextLevel(EKYCLevel.LEVEL_1);
        setLevel(EKYCLevel.NONE);
      }

      if (kycStatus.levelName === EKYCLevel.LEVEL_1) {
        setNextLevel(EKYCLevel.LEVEL_2);
        setLevel(EKYCLevel.LEVEL_1);
      }

      if (kycStatus.levelName === EKYCLevel.LEVEL_2) {
        setNextLevel(EKYCLevel.LEVEL_3);
        setLevel(EKYCLevel.LEVEL_2);
      }

      if (kycStatus.levelName === EKYCLevel.LEVEL_3) {
        setLevel(EKYCLevel.LEVEL_3);
        setNextLevel(EKYCLevel.NONE);
      }
    }
  }, [kycStatus]);

  const benefits = [
    {
      icon: <Rewards className="size-8 text-yellow-2" />,
      title: <Trans id="profile.kyc.unlockRain">Unlock Rain</Trans>,
      description: (
        <Trans id="profile.kyc.joinRain">
          Join the rain and win free coins.
        </Trans>
      ),
    },
    {
      icon: <TicketYellow className="size-8 text-yellow-2" />,
      title: (
        <Trans id="profile.kyc.freeRaffleTickets">Free raffle tickets</Trans>
      ),
      description: (
        <Trans id="profile.kyc.freeRaffleTicketsDescription">
          Win free raffle tickets. See raffle page for details.
        </Trans>
      ),
    },
    {
      icon: <CoinsDollar className="size-8 text-yellow-2" />,
      title: <Trans id="profile.kyc.vipRewards">VIP Rewards</Trans>,
      description: (
        <Trans id="profile.kyc.vipRewardsDescription">
          Tip other users and get tipped.
        </Trans>
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-6 rounded-lg bg-dark-2 p-6">
      <div className="flex w-full items-center justify-between">
        <span className="text-sm font-semibold text-light-3">
          <Trans id="profile.verification">Verification</Trans>
        </span>
        <div className="flex items-center gap-3">
          <span className="text-[10px] font-semibold text-light-4 lg:text-xs">
            <Trans id="profile.kyc.status">Status:</Trans>
          </span>
          <div
            className={cn(
              "flex items-center justify-center gap-1 rounded-lg px-2 py-1 lg:py-2 lg:px-3",
              isVerified ? "bg-green-4" : "bg-yellow-4",
            )}
          >
            {isVerified ? (
              <>
                <Safety className="size-3 text-green-1" />
                <span className="text-sm font-semibold text-green-1">
                  {formatLevel(level)}{" "}
                  <Trans id="profile.kyc.verified">Verified</Trans>
                </span>
              </>
            ) : (
              <>
                <Warning className="size-3 text-yellow-3" />
                <span className="text-sm font-semibold text-yellow-3">
                  <Trans id="profile.kyc.unverified">Unverified</Trans>
                </span>
              </>
            )}
          </div>
        </div>
      </div>
      <div className="flex w-full gap-6 max-md:flex-col max-md:gap-2">
        {benefits.map((item, index) => (
          <div
            key={index}
            className="flex size-full items-center gap-6 rounded-xl border-2 border-dashed border-dark-1 bg-dark-3 p-6"
          >
            <span className="size-8">{item.icon}</span>
            <div className="flex flex-col gap-2">
              <span className="text-sm font-semibold text-light-2">
                {item.title}
              </span>
              <span className="text-[10px] font-semibold text-light-4">
                {item.description}
              </span>
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-6 rounded-lg bg-dark-1 p-6">
        <div className="flex items-center gap-2">
          <Rules className="size-[18px] text-light-2" />
          <span className="text-sm font-semibold text-light-2">KYC</span>
        </div>
        <div className="flex items-end justify-between max-md:flex-col max-md:gap-4">
          <span className="w-2/3 text-[10px] font-semibold leading-6 text-light-4 max-md:w-full">
            <Trans id="profile.kyc.verificationChecks">
              All verification checks and documents are stored and analysed by
              our verification partner, Sumsub.com. In some, rare cases of
              troubleshooting, an employee from CSGold will manually check them.
              CSGold or Sumsub.com will never sell your data.
            </Trans>
          </span>
          <Button
            variant="green"
            className="px-6 max-md:w-full"
            onClick={() => {
              handleStart();
            }}
            disabled={loading}
          >
            <Trans id="profile.kyc.start">Start</Trans>
          </Button>
        </div>
        {isStarted && sumsubToken && (
          <div className="flex w-full items-center rounded-lg bg-dark-1">
            <div className="relative size-full">
              {sumsubToken.data.data && (
                <SumsubWebSdk
                  accessToken={sumsubToken?.data.data}
                  expirationHandler={() => {}}
                />
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Verification;
