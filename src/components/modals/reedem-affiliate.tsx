/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable react-hooks/exhaustive-deps */

"use client";

import { useQuery, useQueryClient } from "@tanstack/react-query";
import React, { useEffect, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { Modal } from "@/components/modal";
import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";
import { EModalType } from "@/contexts/ModalContext";
import { AFFILIATE_QUERY_KEYS } from "@/features/affiliates/constants";
import { getUsedAffiliateCode } from "@/features/affiliates/domain";
import { useAppStore } from "@/features/app/store";
import { useModal } from "@/hooks/useModal";

const RedeemAffiliate = () => {
  const queryClient = useQueryClient();

  const getServerTime = useAppStore(useShallow((state) => state.getServerTime));

  const { isOpen, closeModal } = useModal(EModalType.REDEEM_AFFILIATE);
  const [canEdit, setCanEdit] = useState(false);
  const [affiliateCode, setAffiliateCode] = useState("");
  const [affiliateTime, setAffiliateTime] = useState(0);
  const [timeLeft, setTimeLeft] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { useAffiliate } = useAppStore(
    useShallow((state) => ({
      useAffiliate: state.useAffiliate,
    })),
  );

  const { data: affiliateData, status } = useQuery({
    queryKey: [AFFILIATE_QUERY_KEYS.USED_AFFILIATE],
    queryFn: () => getUsedAffiliateCode(),
  });

  useEffect(() => {
    if (!status) return;

    if (affiliateData?.data) {
      setAffiliateCode(affiliateData.data.code);
      setAffiliateTime(affiliateData.data.activatedAt * 1000);
    }
  }, [affiliateData, status]);

  const handleRedeem = async () => {
    setIsSubmitting(true);

    try {
      const { success } = await useAffiliate(affiliateCode);

      if (success) {
        closeModal();
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    const calculateTimeLeft = () => {
      const endDate = new Date(affiliateTime + 5 * 24 * 60 * 60 * 1000);
      const difference = endDate.getTime() - getServerTime();

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((difference / (1000 * 60)) % 60);
        const seconds = Math.floor((difference / 1000) % 60);

        let timeString;

        if (days > 0) {
          timeString = `${days}d ${hours < 10 ? "0" : ""}${hours}:${minutes < 10 ? "0" : ""}${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
        } else if (hours > 0) {
          timeString = `${hours}:${minutes < 10 ? "0" : ""}${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
        } else {
          timeString = `${minutes < 10 ? "0" : ""}${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
        }

        return {
          timeString,
        };
      }

      return {
        timeString: "00:00",
      };
    };

    const timer = setInterval(() => {
      const time = calculateTimeLeft();

      setTimeLeft(time.timeString);
    }, 1000);

    return () => clearInterval(timer);
  }, [getServerTime, affiliateTime]);

  useEffect(() => {
    if (timeLeft === "00:00") {
      setCanEdit(true);
    } else {
      setCanEdit(false);
    }
  }, [timeLeft]);

  if (status !== "success") {
    return null;
  }

  return (
    <Modal
      className="flex !max-w-xl flex-col items-center justify-center overflow-hidden rounded-xl border border-gray-secondary bg-dark-secondary"
      isOpen={isOpen}
      onClose={closeModal}
      title={
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center">
            <Icons.AffiliateRedeem />
          </div>
          <span className="flex items-center">Redeem Code</span>
        </div>
      }
    >
      <div className="flex flex-col">
        <div className="z-10 flex size-full flex-col gap-[13px] p-3">
          <div className="flex flex-col gap-1">
            <div className="flex w-full flex-col items-center justify-center rounded-md border border-gray-light bg-gray-main p-2">
              <input
                type="text"
                value={affiliateCode}
                onChange={(e) => setAffiliateCode(e.target.value)}
                onKeyUp={(e) => e.key === "Enter" && handleRedeem()}
                placeholder="Enter code here"
                className="size-full h-6 text-sm"
                disabled={!canEdit}
              />
            </div>
          </div>

          <div className="relative flex flex-col items-center justify-center gap-1 overflow-hidden rounded bg-gray-secondary px-3 py-[6px] text-sm shadow-[0px_2px_0px_0px_#111218]">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gold-main opacity-50 blur-[54px]"></div>
            <p>
              Redeem an <span className="text-gold-main">affiliate code</span>{" "}
              to support your favorite creator!
            </p>
            <p className="text-white/50">
              Can be changed {timeLeft === "00:00" ? "now" : `in ${timeLeft}`}.
            </p>
          </div>

          <div className="flex w-full items-center justify-center">
            <Button
              className="w-full"
              onClick={handleRedeem}
              loading={isSubmitting}
              disabled={!canEdit || !affiliateCode.trim()}
            >
              Redeem Code
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export { RedeemAffiliate };
