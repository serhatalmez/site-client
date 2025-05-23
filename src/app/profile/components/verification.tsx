/* eslint-disable unused-imports/no-unused-imports */
"use client";
import SumsubWebSdk from "@sumsub/websdk-react";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import React, { useEffect, useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { EModalType } from "@/features/modal/types";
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

  const { openModal } = useModal(EModalType.KYC);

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
      title: "Unlock Rain",
      description: "Join the rain and win free coins.",
    },
    {
      icon: <TicketYellow className="size-8 text-yellow-2" />,
      title: "Free raffle tickets",
      description: "Win free raffle tickets. See raffle page for details.",
    },
    {
      icon: <CoinsDollar className="size-8 text-yellow-2" />,
      title: "VIP Rewards",
      description: "Tip other users and get tipped.",
    },
  ];

  return (
    <div className="flex flex-col gap-6 rounded-lg bg-dark-2 p-6">
      <div className="flex w-full justify-between">
        <span className="text-sm font-semibold text-light-3">Verification</span>
        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold text-light-4">Status:</span>
          <div
            className={cn(
              "flex items-center justify-center gap-1 rounded-lg py-2 px-3",
              isVerified ? "bg-green-4" : "bg-yellow-4",
            )}
          >
            {isVerified ? (
              <>
                <Safety className="size-3 text-yellow-3" />
                <span className="text-sm font-semibold text-yellow-3">
                  {formatLevel(level)}
                  Verified
                </span>
              </>
            ) : (
              <>
                <Warning className="size-3 text-yellow-3" />
                <span className="text-sm font-semibold text-yellow-3">
                  Unverified
                </span>
              </>
            )}
          </div>
        </div>
      </div>
      <div className="flex w-full gap-6 max-md:flex-col max-md:gap-2">
        {benefits.map((item) => (
          <div
            key={item.title}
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
            All verification checks and documents are stored and analysed by our
            verification partner, Sumsub.com. In some, rare cases of
            troubleshooting, an employee from CSGold will manually check them.
            CSGold or Sumsub.com will never sell your data.
          </span>
          <Button
            variant="green"
            className="px-6 max-md:w-full"
            onClick={() => {
              handleStart();
            }}
            disabled={loading}
          >
            Start
          </Button>
        </div>
        {isStarted && sumsubToken && (
          <div className="flex w-full items-center rounded-lg bg-dark-1">
            <div className="relative h-full w-96 max-md:w-full">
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
