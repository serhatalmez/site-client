/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { useForm } from "react-hook-form";

import { Modal } from "@/components/Modal";

import { useAppContext } from "@/contexts/AppContext";

import { Button } from "@/components/Button";
import { IReedemCodeForm } from "@/features/user/types";

import { useModalContext } from "@/contexts/ModalContext/ModalContext";
import { EModalType } from "@/contexts/ModalContext/constants";

import "@/components/Modals/RedeemAffiliate/RedeemAffiliate.scss";

const RedeemAffiliate = () => {
  const { openedModals, toggleModal, data } = useModalContext();

  const affiliateCode = data?.REDEEM_AFFILIATE.code;

  const { useAffiliate } = useAppContext();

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
    await useAffiliate(data.code);
  });

  return (
    <Modal
      className="scoped-class-modal-affiliates-redeem"
      isOpen={openedModals.REDEEM_AFFILIATE === true}
      onClose={() => toggleModal(EModalType.REDEEM_AFFILIATE, "close")}
    >
      {/* Slot content replacement in React */}
      <div className="container">
        <Image
          src="/assets/img/modal/affiliates/coin-bg.png"
          className="coins-img"
          alt="Coin Background"
          width={1000}
          height={1000}
        />

        <div className="input-group gradient-border">
          <label className="gradient-border">Redeem Code</label>
          <input
            type="text"
            {...register("code")}
            onKeyUp={(e) => e.key === "Enter" && onSubmit()}
            placeholder="Redeem code here..."
          />
        </div>

        <div className="desc">
          <p className="m-0 p-0">
            Redeem an <span className="color-green">affiliate code</span> and
            earn{" "}
            <Image
              src="/assets/img/app/chips.svg"
              alt="Chips Icon"
              width={10}
              height={10}
            />
            <span className="gradient-primary">0.5</span> for free.
          </p>
          <p className="muted m-0 mb-1 mt-2">Can only be redeemed once.</p>
        </div>

        <Button
          type="primary"
          size="medium"
          onClick={onSubmit}
          loading={isSubmitting}
        >
          REDEEM
        </Button>
      </div>
    </Modal>
  );
};

export { RedeemAffiliate };
