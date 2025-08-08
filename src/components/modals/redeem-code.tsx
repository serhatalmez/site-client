"use client";

import { Trans } from "@lingui/react/macro";
import { useMutation, useQuery } from "@tanstack/react-query";
import Image from "next/image";

import { Modal } from "@/components/modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Icons } from "@/constants/icons";
import { AFFILIATE_QUERY_KEYS } from "@/features/affiliates/constants";
import {
  affiliateUse,
  getUsedAffiliateCode,
} from "@/features/affiliates/domain";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";

const RedeemCodeModal = () => {
  const redeemModal = useModal(EModalType.REDEEM_AFFILIATE);

  const { data: affiliateData, status } = useQuery({
    queryKey: [AFFILIATE_QUERY_KEYS.USED_AFFILIATE],
    queryFn: () => getUsedAffiliateCode(),
    enabled: redeemModal.isOpen,
  });

  const redeemCodeMutation = useMutation({
    mutationFn: affiliateUse,
  });
  let currentCode = affiliateData?.data?.code || "CSGOLD";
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
      title="Redeem Code"
      titleIcon={<Icons.GiftFilled className="size-6 !text-light-2" />}
      className="!max-h-[410px] !max-w-[345px] !overflow-hidden border-light-5 bg-dark-1 pb-0"
    >
      <div className=" flex w-full flex-col gap-6 overflow-hidden">
        <div className="flex flex-col">
          <p className="text-sm text-light-3">
            {affiliateData?.data?.code ? (
              <>
                <Trans id="redeem_code.current_code">
                  You are currently using code{" "}
                </Trans>
                <span className="font-bold">{currentCode}</span>
                {isInCooldown ? (
                  <p>
                    <Trans id="redeem_code.change_date">
                      You can change your affiliate code again on{" "}
                    </Trans>
                    <span className="text-yellow-3">{canChangeDate}</span>{" "}
                    <Trans id="redeem_code.after_deposit">
                      or after one deposit.
                    </Trans>
                  </p>
                ) : (
                  <p>
                    <Trans id="redeem_code.change_affiliate_code">
                      Click the button below to change your affiliate code.
                    </Trans>
                  </p>
                )}
              </>
            ) : (
              <>
                <Trans id="redeem_code.referred_by">
                  You were referred to by{" "}
                </Trans>
                <span className="font-bold">{currentCode}</span>.
                <Trans id="redeem_code.claim_rewards">
                  Click the button below to claim the rewards.
                </Trans>
              </>
            )}
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <div className="flex w-full items-center">
            <span className="text-sm text-light-3">
              {" "}
              <Trans id="redeem_code.code">Code</Trans>
            </span>
          </div>
          <div className="flex w-full items-center gap-2">
            <Input
              type="text"
              onChange={(e) => (currentCode = e.target.value)}
              value={currentCode}
              inputSize={"lg"}
              variant="secondary"
              disabled={
                redeemCodeMutation.isSuccess ||
                redeemCodeMutation.isPending ||
                status === "pending" ||
                !!isInCooldown
              }
            />
            <Button
              variant="green"
              onClick={() => redeemCodeMutation.mutate(currentCode)}
              size={"md"}
              disabled={
                redeemCodeMutation.isSuccess ||
                redeemCodeMutation.isPending ||
                !!isInCooldown
              }
            >
              {redeemCodeMutation.isSuccess ? (
                <div className="flex items-center gap-2">
                  <Icons.Check className="size-4" />
                  <Trans id="redeem_code.claimed">Claimed</Trans>
                </div>
              ) : redeemCodeMutation.isPending ? (
                <Trans id="redeem_code.claiming">Claiming...</Trans>
              ) : isInCooldown ? (
                "Cooldown"
              ) : (
                "Claim"
              )}
            </Button>
          </div>
        </div>
        <div className="absolute inset-x-0 -bottom-8 z-0 h-[50px] rounded-3xl bg-yellow-1 blur-[42px]" />
        <div className="flex justify-center">
          <Image
            src={"assets/rewards/rewards-artwork.webp"}
            alt={""}
            width={400}
            height={280}
            className="-mt-14 translate-y-[60px] -rotate-6 scale-110"
          />
        </div>
      </div>
    </Modal>
  );
};

export default RedeemCodeModal;
