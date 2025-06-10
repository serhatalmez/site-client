"use client";

import { useMutation, useQuery } from "@tanstack/react-query";
import Image from "next/image";
import { useEffect, useState } from "react";

import { Modal } from "@/components/modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Icons } from "@/constants/icons";
import { AFFILIATE_QUERY_KEYS } from "@/features/affiliates/constants";
import { getUsedAffiliateCode } from "@/features/affiliates/domain";
import { EModalType } from "@/features/modal/types";
import { affiliateUse } from "@/features/user/domain";
import { useModal } from "@/hooks/useModal";

const RedeemCodeModal = () => {
  const [code, setCode] = useState<string>("CSGOLD");
  const redeemModal = useModal(EModalType.REDEEM_AFFILIATE);

  const { data: affiliateData, status } = useQuery({
    queryKey: [AFFILIATE_QUERY_KEYS.USED_AFFILIATE],
    queryFn: () => getUsedAffiliateCode(),
  });

  useEffect(() => {
    if (!status) return;

    if (affiliateData?.data) {
      setCode(affiliateData.data.code);
    }
  }, [affiliateData, status]);

  const RedeemCodeMutation = useMutation({
    mutationFn: affiliateUse,
  });

  return (
    <Modal
      isOpen={redeemModal.isOpen}
      onClose={() => {
        setCode("");
        redeemModal.closeModal();
      }}
      title="Redeem Code "
      titleIcon={<Icons.GiftFilled className="size-6 !text-light-2" />}
      className="!max-h-[410px] !max-w-[345px] !overflow-hidden border-light-5 bg-dark-1 pb-0"
    >
      <div className="mt-2 flex w-full flex-col gap-6 overflow-hidden">
        <div className="flex flex-col">
          <p className="text-sm text-light-3">
            You were referred to by <span className="font-bold">{code} </span>{" "}
            click the button below to claim the rewards.
          </p>
        </div>
        <div className="flex flex-col gap-4">
          {" "}
          <div className="flex w-full items-center">
            <span className="text-sm text-light-3">Code</span>
          </div>
          <div className=" flex w-full items-center gap-2">
            <Input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder={code}
              inputSize={"lg"}
              variant="secondary"
            />

            <Button
              variant="green"
              onClick={() => RedeemCodeMutation.mutate(code)}
              size={"md"}
            >
              Claim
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
