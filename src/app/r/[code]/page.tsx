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
    title: "+5% Deposit Bonus",
    description:
      "Receive a 5% bonus on your first deposit and all future deposits.",
    image: "https://cdn.csgold.bet/assets/v2/affiliates/5percent.webp",
    type: "DEPOSIT_BONUS",
  },
  {
    id: 2,
    title: "Free Caramel Case",
    description:
      "After your first deposit, receive a key to unlock this exclusive case! This offer is available once per account.",
    image: "https://cdn.csgold.bet/assets/v2/cases-compressed/caramel.webp",
    type: "FREE_CASE",
  },
  {
    id: 3,
    title: "Free Golden Beach Case",
    description:
      "After your first deposit, receive a key to unlock this exclusive case! This offer is available once per account.",
    image:
      "https://cdn.csgold.bet/assets/v2/cases-compressed/golden_beach.webp",
    type: "FREE_CASE",
  },
  {
    id: 4,
    title: "Free Opulent Case",
    description:
      "After your first deposit, receive a key to unlock this exclusive case! This offer is available once per account.",
    image: "https://cdn.csgold.bet/assets/v2/cases-compressed/opulent.webp",
    type: "FREE_CASE",
  },
];

const AffiliateCodePage = () => {
  const { code } = useParams<{ code: string }>();
  const [affiliateCode, setAffiliateCode] = useState(code || "");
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
    <div className="main-padding w-full">
      <h1 className="mb-2 text-xl text-white sm:text-2xl">
        <span className="text-light-1">
          {affiliateCode.toLowerCase() === "csgodiamonds"
            ? "You've been invited to join"
            : codeData?.data?.username
              ? `${codeData.data.username} invites you to join`
              : "You've been invited to join"}
        </span>
        <span className="font-semibold text-primary"> CSGODIAMONDS</span>
      </h1>

      <p className="mb-4 text-xs text-light-2 sm:mb-6 sm:text-sm">
        Apply code and redeem the benefits
      </p>

      <div
        className={cn(
          "mb-6 flex w-full flex-col items-start gap-2 sm:max-w-md sm:flex-row sm:items-center sm:gap-4",
          isInCooldown && "mb-12",
        )}
      >
        <Input
          className="h-10 w-full"
          variant="secondary"
          value={affiliateCode}
          onChange={(e) => setAffiliateCode(e.target.value)}
          disabled={true}
          error={
            isInCooldown ? (
              <div className="absolute left-0 top-full mt-2 text-xs text-red-2">
                Code change available on{" "}
                <span className="font-semibold">{canChangeDate}</span> or after
                one deposit.
              </div>
            ) : null
          }
        />
        <Button
        variant={"green"}
          onClick={handleRedeemCode}
          disabled={!affiliateCode.trim() || isSubmitting}
          loading={isSubmitting}
          className="mt-2 w-full sm:mt-0 sm:w-auto"
        >
          Redeem
        </Button>
      </div>

      <h2 className="mb-3 text-base font-medium text-light-1 sm:mb-4 sm:text-lg">
        Your benefits when applying{" "}
        {codeData?.data?.username ? `${codeData.data.username}'s` : "this"} code
      </h2>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
        {offers.map((offer, index) => (
          <div
            key={index}
            className="flex flex-col items-center gap-3 rounded-lg bg-dark-2 p-3 xs:flex-row sm:gap-4 sm:p-4"
          >
            <div className="size-20 shrink-0 overflow-hidden xs:size-24 sm:size-28">
              <Image
                src={offer.image}
                alt={offer.title}
                width={200}
                height={165}
                // if its not first child, pb-2
                className={cn(
                  "size-full scale-[1.35] object-contain",
                  offer.type === "FREE_CASE" && "pb-3",
                )}
              />
            </div>
            <div className="flex flex-col gap-1 text-center xs:text-left sm:gap-2">
              <h3 className="text-sm font-semibold sm:text-base">
                <span className="text-primary">
                  {offer.title.split(" ")[0]}
                </span>{" "}
                <span className="text-light-1">
                  {offer.title.split(" ").slice(1).join(" ")}
                </span>
              </h3>
              <p className="text-xs text-light-2 sm:text-sm">
                {offer.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AffiliateCodePage;
