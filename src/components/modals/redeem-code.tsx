"use client";

import { t } from "@lingui/core/macro";
import { Trans } from "@lingui/react/macro";
import { useMutation, useQuery } from "@tanstack/react-query";
import Image from "next/image";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import { Modal } from "@/components/modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AFFILIATE_QUERY_KEYS } from "@/features/affiliates/constants";
import {
  affiliateUse,
  getUsedAffiliateCode,
} from "@/features/affiliates/domain";
import { EModalType } from "@/features/modal/types";
import { redeemPromoCode } from "@/features/wallet/domain";
import { useModal } from "@/hooks/useModal";
import Check from "@/icons/check.svg";
import GiftFilled from "@/icons/gift_filled.svg";

import { Tabs } from "../tabs";

const RedeemCodeModal = () => {
  const redeemModal = useModal(EModalType.REDEEM_AFFILIATE);
  const [code, setCode] = useState<string>("");
  const [promoCode, setPromoCode] = useState<string>("");
  const {
    data: affiliateData,
    status,
    isSuccess,
  } = useQuery({
    queryKey: [AFFILIATE_QUERY_KEYS.USED_AFFILIATE],
    queryFn: () => getUsedAffiliateCode(),
    enabled: redeemModal.isOpen,
  });

  const redeemCodeMutation = useMutation({
    mutationFn: affiliateUse,
  });

  const promoCodeMutation = useMutation({
    mutationFn: redeemPromoCode,
    onSuccess: (response) => {
      if (response.success) {
        toast.success("Promo code redeemed successfully");
      } else {
        toast.error("Invalid promo code");
      }
    },
    onError: () => {
      toast.error("An error occurred while redeeming the promo code");
    },
  });

  useEffect(() => {
    if (isSuccess) {
      setCode(affiliateData.data?.code || "CSGOLD");
    }
  }, [isSuccess, affiliateData]);

  const displayCode = affiliateData?.data?.code || "CSGOLD";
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
    <Modal
      isOpen={redeemModal.isOpen}
      onClose={redeemModal.closeModal}
      title={t`Redeem Code`}
      className="max-w-96 !overflow-hidden border-light-5 bg-dark-1 pb-0"
    >
      <Tabs
        buttonClassName="h-8 rounded-lg"
        tabsClassName="rounded-xl"
        variant="gray"
        tabs={[
          {
            name: "Affiliate Code",
            content: (
              <div className="flex w-full flex-col gap-6 overflow-hidden">
                <div className="flex flex-col">
                  <p className="text-sm text-light-4 font-medium">
                    {affiliateData?.data?.code ? (
                      <>
                        <Trans id="redeem_code.current_code">
                          You are currently using code{" "}
                        </Trans>
                        <span className="font-bold">{displayCode}</span>
                        {isInCooldown ? (
                          <span className="mt-1 block">
                            <Trans id="redeem_code.change_date">
                              You can change your affiliate code again on{" "}
                            </Trans>
                            <span className="text-yellow-3">
                              {canChangeDate}
                            </span>{" "}
                            <Trans id="redeem_code.after_deposit">
                              or after one deposit.
                            </Trans>
                          </span>
                        ) : (
                          <span className="mt-1 block">
                            <Trans id="redeem_code.change_affiliate_code">
                              Click the button below to change your affiliate
                              code.
                            </Trans>
                          </span>
                        )}
                      </>
                    ) : (
                      <>
                        <Trans id="redeem_code.referred_by">
                          You were referred to by{" "}
                        </Trans>
                        <span className="font-bold">{displayCode}</span>.
                        <span className="mt-1 block font-medium">
                          <Trans id="redeem_code.claim_rewards">
                            Click the button below to claim the rewards.
                          </Trans>
                        </span>
                      </>
                    )}
                  </p>
                </div>

                <div className="flex flex-col gap-4">
                  <div className="flex w-full items-center">
                    <span className="text-sm text-light-3">
                      <Trans id="redeem_code.code">Code</Trans>
                    </span>
                  </div>
                  <div className="flex w-full items-center gap-2">
                    <div className="flex !max-h-10 flex-1 items-center rounded-lg bg-dark-2 p-3">
                      <Input
                        type="text"
                        onChange={(e) => setCode(e.target.value)}
                        value={code}
                        variant="transparent"
                        className="pl-0 text-xs"
                        disabled={
                          redeemCodeMutation.isSuccess ||
                          redeemCodeMutation.isPending ||
                          status === "pending" ||
                          !!isInCooldown
                        }
                      />
                    </div>
                    <Button
                      variant="green"
                      className="h-[38px]"
                      onClick={() => redeemCodeMutation.mutate(code)}
                      size={"md"}
                      disabled={
                        redeemCodeMutation.isSuccess ||
                        redeemCodeMutation.isPending ||
                        !!isInCooldown
                      }
                    >
                      {redeemCodeMutation.isSuccess ? (
                        <div className="flex items-center gap-2">
                          <Check className="size-4" />
                          <Trans id="redeem_code.claimed">Claimed</Trans>
                        </div>
                      ) : redeemCodeMutation.isPending ? (
                        <Trans id="redeem_code.claiming">Claiming...</Trans>
                      ) : isInCooldown ? (
                        <Trans id="redeem_code.cooldown">Cooldown</Trans>
                      ) : (
                        <Trans id="redeem_code.claim">Claim</Trans>
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            ),
          },
          {
            name: "Promocode",
            content: (
              <div className="flex w-full flex-col gap-6 overflow-hidden">
                <div className="flex flex-col">
                  <p className="text-sm text-light-3">
                    <Trans id="redeem_code.promocode_description">
                      Enter a promotional code to redeem rewards. <br /> Do not
                      share your promo code with others.
                    </Trans>
                  </p>
                </div>

                <div className="flex flex-col gap-4">
                  <div className="flex w-full items-center">
                    <span className="text-sm text-light-3">
                      <Trans id="redeem_code.promocode">Promocode</Trans>
                    </span>
                  </div>
                  <div className="flex w-full items-center gap-2">
                    <Input
                      type="text"
                      onChange={(e) => setPromoCode(e.target.value)}
                      value={promoCode}
                      inputSize={"lg"}
                      variant="secondary"
                      disabled={
                        promoCodeMutation.isSuccess ||
                        promoCodeMutation.isPending ||
                        status === "pending"
                      }
                    />
                    <Button
                      variant="green"
                      onClick={() =>
                        promoCodeMutation.mutate({ code: promoCode })
                      }
                      size={"md"}
                      disabled={
                        promoCodeMutation.isSuccess ||
                        promoCodeMutation.isPending
                      }
                    >
                      {promoCodeMutation.isSuccess ? (
                        <div className="flex items-center gap-2">
                          <Check className="size-4" />
                          <Trans id="redeem_code.claimed">Claimed</Trans>
                        </div>
                      ) : promoCodeMutation.isPending ? (
                        <Trans id="redeem_code.claiming">Claiming...</Trans>
                      ) : (
                        <Trans id="redeem_code.claim">Claim</Trans>
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            ),
          },
        ]}
        defaultIndex={0}
      />
      <div className="flex justify-center relative h-32 -mt-12 w-full p-0 pointer-events-none">
        <Image
          src={"/assets/rewards/redeem_code_artwork.webp"}
          alt={"Redeem Code Artwork"}
          fill
          className="scale-110 mt-4"
        />
      </div>
    </Modal>
  );
};

export default RedeemCodeModal;
