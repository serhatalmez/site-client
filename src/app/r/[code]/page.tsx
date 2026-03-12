"use client";

import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AFFILIATE_QUERY_KEYS } from "@/features/affiliates/constants";
import {
  getCodeAffiliateInfo,
  getUsedAffiliateCode,
} from "@/features/affiliates/domain";
import { useAppStore } from "@/features/app/store";
import { cn } from "@/lib/utils";

const offers = [
  {
    id: 1,
    title: "Deposit Bonus",
    description:
      "Receive a 5% bonus on your first deposit and all future deposits.",
    image: "/assets/rewards/referral/deposit-bonus.png",
    type: "DEPOSIT_BONUS",
    noButton: true,
  },
  {
    id: 2,
    title: "Caramel Case",
    description:
      "After your first deposit, receive a key to unlock this exclusive case! This offer is available once per account.",
    image: "https://cdn.csgold.bet/assets/v2/cases-compressed/caramel.webp",
    type: "FREE_CASE",
    buttonAction: "caramel_case",
  },
  {
    id: 3,
    title: "Golden Beach Case",
    description:
      "After your first deposit, receive a key to unlock this exclusive case! This offer is available once per account.",
    image:
      "https://cdn.csgold.bet/assets/v2/cases-compressed/golden_beach.webp",
    type: "FREE_CASE",
    buttonAction: "golden_beach_case",
  },
  {
    id: 4,
    title: "Opulent Case",
    description:
      "After your first deposit, receive a key to unlock this exclusive case! This offer is available once per account.",
    image: "https://cdn.csgold.bet/assets/v2/cases-compressed/opulent.webp",
    type: "FREE_CASE",
    buttonAction: "opulent_case",
  },
];

const AffiliateCodePage = () => {
  const { code } = useParams<{ code: string }>();
  const codeParam = code && code.toUpperCase();
  const [affiliateCode, setAffiliateCode] = useState(codeParam || "");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const router = useRouter();
  const {
    data: affiliateData,
    status,
    isSuccess,
  } = useQuery({
    queryKey: [AFFILIATE_QUERY_KEYS.USED_AFFILIATE],
    queryFn: () => getUsedAffiliateCode(),
  });

  const { me, affiliate } = useAppStore(
    useShallow((state) => ({
      me: state.me,
      affiliate: state.useAffiliate,
    })),
  );

  const { data: codeData } = useQuery({
    queryKey: [AFFILIATE_QUERY_KEYS.CODE_AFFILIATE_INFO, affiliateCode],
    queryFn: () => getCodeAffiliateInfo(affiliateCode),
    enabled: !!affiliateCode && affiliateCode !== "csgodiamonds",
  });

  const handleRedeemCode = async () => {
    if (!affiliateCode) return;

    if (!me) {
      localStorage.setItem("rc", affiliateCode);
      router.push("/");
    } else {
      setIsSubmitting(true);
      try {
        const response = await affiliate(affiliateCode);
        if (response.success) {
          router.push("/");
        }
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const activatedAt = affiliateData?.data?.activatedAt;

  const canChangeDate =
    activatedAt && !affiliateData?.data?.hasDeposited
      ? new Date(
          new Date(activatedAt).getTime() + 5 * 24 * 60 * 60 * 1000,
        ).toLocaleDateString()
      : null;

  const isInCooldown =
    activatedAt &&
    !affiliateData?.data?.hasDeposited &&
    new Date() <
      new Date(new Date(activatedAt).getTime() + 5 * 24 * 60 * 60 * 1000);

  return (
    <div className="main-padding flex w-full flex-col gap-12">
      <div className="flex items-center gap-8">
        <Image
          src="/assets/rewards/referral/ref_artwork.png"
          alt="Referral Artwork"
          width={168}
          height={120}
        />
        <div className="flex flex-col gap-4">
          <h1 className="text-xl text-white sm:text-2xl">
            <span className="text-light-1">
              {affiliateCode.toLowerCase() === "csgodiamonds" ? (
                <span className="font-medium text-[#D9E0F4]">
                  You&apos;ve been invited to join
                </span>
              ) : codeData?.data?.username ? (
                <span className="font-bold text-light-1">
                  {codeData.data.username}{" "}
                  <span className="font-medium text-[#D9E0F4]">
                    has invited you to join
                  </span>
                </span>
              ) : (
                <span className="font-medium text-[#D9E0F4]">
                  You&apos;ve been invited to join
                </span>
              )}
            </span>
            <span className="font-semibold text-[#D9E0F4]"> CSGODIAMONDS</span>
          </h1>

          <p className="text-xs font-semibold text-light-4 md:text-sm">
            Apply their code and claim the rewards
          </p>

          <div
            className={cn(
              "flex w-full flex-col items-start gap-2 sm:max-w-md sm:flex-row sm:items-center sm:gap-4",
              isInCooldown && "mb-12",
            )}
          >
            <Input
              className="h-11 w-full"
              variant="default"
              value={affiliateCode}
              onChange={(e) => setAffiliateCode(e.target.value)}
              disabled={true}
              error={
                isInCooldown ? (
                  <div className="absolute left-0 top-full mt-2 text-xs text-red-2">
                    Code change available on{" "}
                    <span className="font-semibold">{canChangeDate}</span> or
                    after one deposit.
                  </div>
                ) : null
              }
            />
            <Button
              variant={"green"}
              onClick={handleRedeemCode}
              disabled={!affiliateCode.trim() || isSubmitting}
              loading={isSubmitting}
              className="px-6"
            >
              Claim
            </Button>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <p className="text-xs font-semibold text-light-3">Claim Rewards</p>
        <div className="grid grid-cols-1 gap-2">
          {offers.map((offer, index) => (
            <div
              key={index}
              className="flex items-center justify-between rounded-lg bg-dark-1 p-3"
            >
              <div className="flex items-center gap-4">
                <div className="size-14 shrink-0 overflow-hidden">
                  <Image
                    src={offer.image}
                    alt={offer.title}
                    width={200}
                    height={165}
                    // if its not first child, pb-2
                    className={cn(
                      "size-full scale-[1.35] object-contain",
                      offer.type === "FREE_CASE" && "pb-3",
                      offer.type === "DEPOSIT_BONUS" && "scale-100",
                    )}
                  />
                </div>
                <div className="flex flex-col gap-1 text-center xs:text-left sm:gap-2">
                  <h3 className="text-sm font-bold">
                    <span className="text-light-1">{offer.title}</span>
                  </h3>
                  <p className="text-xs font-semibold text-light-4">
                    {offer.description}
                  </p>
                </div>
              </div>
              {/* {!offer.noButton && (
                <Button
                  variant={"green"}
                  onClick={handleRedeemCode}
                  disabled={!affiliateCode.trim() || isSubmitting}
                  loading={isSubmitting}
                  className="px-6"
                >
                  Claim
                </Button>
              )} */}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AffiliateCodePage;
