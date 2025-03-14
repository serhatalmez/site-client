/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable react-hooks/exhaustive-deps */

"use client";

import { useQuery } from "@tanstack/react-query";
import React, { useEffect, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { Modal } from "@/components/modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AFFILIATE_QUERY_KEYS } from "@/features/affiliates/constants";
import { getUsedAffiliateCode } from "@/features/affiliates/domain";
import { useAppStore } from "@/features/app/store";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";

const RedeemAffiliate = () => {
  const { getServerTime, me } = useAppStore(
    useShallow((state) => {
      return {
        getServerTime: state.getServerTime,
        me: state.me,
      };
    }),
  );

  const { isOpen, closeModal, openModal } = useModal(
    EModalType.REDEEM_AFFILIATE,
  );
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
    enabled: !!me,
  });

  useEffect(() => {
    const code = localStorage.getItem("rc");

    if (me && code) {
      localStorage.removeItem("rc");
      setAffiliateCode(code);
      openModal({ code });
    }
  }, [me]);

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
      className="!max-w-xl"
      isOpen={isOpen}
      onClose={closeModal}
      title="Redeem Code"
    >
      <div className="flex flex-col">
        <div className="z-10 flex size-full flex-col gap-3">
          <div className="flex flex-col gap-1">
            <Input
              type="text"
              value={affiliateCode}
              onChange={(e) => setAffiliateCode(e.target.value)}
              onKeyUp={(e) => e.key === "Enter" && handleRedeem()}
              placeholder="Enter code here"
              className="size-full h-6 text-sm"
              disabled={!canEdit}
            />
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
