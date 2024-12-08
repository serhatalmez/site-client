/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable react-hooks/exhaustive-deps */

"use client";

import Image from "next/image";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useShallow } from "zustand/react/shallow";

import { Modal } from "@/components/modal";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/features/app/store";
import { useModalStore } from "@/features/modal/store";
import { EModalType } from "@/features/modal/types";
import type { IReedemCodeForm } from "@/features/user/types";

const RedeemAffiliate = () => {
  const { openedModals, toggleModal, data } = useModalStore(
    useShallow((state) => ({
      openedModals: state.openedModals,
      toggleModal: state.toggleModal,
      data: state.data,
    })),
  );
  const { useAffiliate } = useAppStore(
    useShallow((state) => ({
      useAffiliate: state.useAffiliate,
    })),
  );
  const affiliateCode = data?.REDEEM_AFFILIATE.code;

  const {
    register,
    handleSubmit,
    setValue,
    formState: { isSubmitting },
  } = useForm<IReedemCodeForm>({
    defaultValues: {
      code: affiliateCode.toUpperCase() || "",
    },
  });

  useEffect(() => {
    setValue("code", affiliateCode || "");
  }, [affiliateCode]);

  const onSubmit = handleSubmit(async (data) => {
    const { success } = await useAffiliate(data.code);

    if (success) {
      toggleModal(EModalType.REDEEM_AFFILIATE, "close");
    }
  });

  return (
    <Modal
      className="flex !max-w-xl flex-col items-center justify-center overflow-hidden rounded-xl border border-gray-secondary bg-gray-main"
      isOpen={openedModals.REDEEM_AFFILIATE === true}
      onClose={() => toggleModal(EModalType.REDEEM_AFFILIATE, "close")}
      showHeader={false}
    >
      {/* Slot content replacement in React */}
      <div className="flex flex-col">
        <Image
          src="/assets/v2/affiliates/coin-bg.png"
          className="absolute right-0 top-0 z-0 size-full object-cover"
          alt="Coin Background"
          width={1000}
          height={1000}
        />
        <div className="z-10 flex items-center justify-between px-4 pt-2">
          <span className="font-bold capitalize">Redeem Affiliate Code</span>
          <div className="flex gap-2 rounded-lg">
            <Button
              variant="secondary"
              size="sm-icon"
              onClick={() => toggleModal(EModalType.REDEEM_AFFILIATE, "close")}
            >
              <span className="text-white">X</span>
            </Button>
          </div>
        </div>

        <div className="z-10 flex size-full flex-col gap-4 px-4 py-6">
          <div className="flex flex-col gap-1">
            <div className="flex w-full flex-col items-center justify-center rounded-md border border-gray-light bg-gray-main p-2">
              <input
                type="text"
                {...register("code")}
                onKeyUp={(e) => e.key === "Enter" && onSubmit()}
                placeholder="Redeem code here..."
                className="size-full text-sm"
              />
            </div>
          </div>

          <div className="flex flex-col items-center justify-center text-sm">
            <p>
              Redeem an <span className="text-primary">affiliate code</span> to
              support your favorite creator!
            </p>
            <p className="text-white/50">
              Can only be redeemed once every five days.
            </p>
          </div>

          <div className="flex w-full items-center justify-center">
            <Button
              size="lg"
              className="font-normal"
              onClick={onSubmit}
              loading={isSubmitting}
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
