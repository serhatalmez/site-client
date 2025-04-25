"use client";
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
import TicketYellow from "@/icons/ticketYellow.svg";
import Unlocked from "@/icons/unlocked.svg";
const formatLevel = (level: EKYCLevel) => {
  if (level === EKYCLevel.LEVEL_1) return "Level 1";
  if (level === EKYCLevel.LEVEL_2) return "Level 2";
  if (level === EKYCLevel.LEVEL_3) return "Level 3";

  return "None";
};

const Verification: React.FC = () => {
  const [nextLevel, setNextLevel] = useState(EKYCLevel.LEVEL_1);
  const [level, setLevel] = useState(EKYCLevel.NONE);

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

  useEffect(() => {
    if (!kycStatus) return;
    if (!sumsubToken) return;

    openModal({
      token: sumsubToken.data.data,
    });
  }, [sumsubToken]);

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
      icon: <Unlocked className="size-8 md:size-10" />,
      title: "Unlock Rain",
      description: "Join the rain and win free coins.",
    },
    {
      icon: <TicketYellow className="size-8 text-yellow-2 md:size-10" />,
      title: "Free raffle tickets",
      description: "Win free raffle tickets. See raffle page for details.",
    },
    {
      icon: <CoinsDollar className="size-8 md:size-10" />,
      title: "VIP Rewards",
      description: "Tip other users and get tipped.",
    },
  ];

  return (
    <div className="flex flex-col gap-4 pb-20">
      {/* Hero Section */}
      <div className="relative flex h-32 w-full overflow-hidden rounded-md border border-gray-secondary bg-dark-secondary md:h-48">
        <div className="z-10 flex w-full flex-col justify-center p-4 md:w-1/2 md:px-6">
          <span className="text-2xl font-bold text-white md:text-4xl">
            Free Play
          </span>
          <span className="text-xl font-bold text-white/50 md:text-4xl">
            With Verification
          </span>
        </div>
        <div className="absolute right-0 top-0 h-full w-1/2 md:relative md:w-1/2">
          <Image
            src="https://cdn.csgold.bet/assets/v2/KYC.webp"
            alt="Verification"
            fill
            className="object-contain object-right"
          />
        </div>
      </div>

      {/* Benefits Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {benefits.map((benefit, index) => (
          <div
            key={index}
            className="flex items-center gap-8 rounded-md border border-gray-secondary bg-dark-secondary p-4"
          >
            <div className="ml-4 flex items-center justify-center">
              {benefit.icon}
            </div>
            <div className="flex w-2/3 flex-col">
              <div className="font-medium text-white">{benefit.title}</div>
              <div className="text-sm text-white/50">{benefit.description}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Verification Section */}
      <div className="flex flex-col gap-4 rounded-md border border-gray-secondary bg-dark-secondary p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="font-medium">KYC Verification</span>
          </div>
        </div>
        <div className="h-px w-full bg-gray-b" />
        <div className="text-sm text-white/50">
          All verification checks and documents are stored by our verification
          partner, Sumsub.com. All verifications and documents are analyzed by
          Sumsub.com and in some, rare cases, an employee from CSGOLD will
          manually check them. CSGOLD or Sumsub.com will never sell your data.
        </div>
        <div className="flex justify-start">
          <Button
            className="w-full font-bold md:w-40"
            onClick={() => fetchSumsubToken()}
            disabled={level === EKYCLevel.LEVEL_3}
            loading={loading}
          >
            {level === EKYCLevel.LEVEL_3
              ? "Fully Verified"
              : "Start Verification"}
          </Button>
        </div>
      </div>
      {/* Status Banner */}
      <div className="flex items-center justify-between rounded-md border border-gray-secondary bg-dark-secondary p-4">
        <div className="flex items-center gap-2">
          <div
            className={`size-3 rounded-full ${isVerified ? "bg-green-500" : "bg-red-500"}`}
          />
          <span className="font-medium">Current Status:</span>
          <span
            className={`font-bold ${isVerified ? "text-green-500" : "text-red-500"}`}
          >
            {isVerified ? "Verified" : "Not Verified"}
          </span>
        </div>
        {level !== EKYCLevel.NONE && (
          <div className="text-sm text-white">Next Level: {nextLevelName}</div>
        )}
      </div>
    </div>
  );
};

export default Verification;
