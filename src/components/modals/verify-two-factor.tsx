"use client";

import React, { useState } from "react";
import toast from "react-hot-toast";
import { useShallow } from "zustand/react/shallow";

import { Modal } from "@/components/modal";
import { OTPInput } from "@/components/otp-input";
import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";
import { EModalType } from "@/contexts/ModalContext";
import { useAppStore } from "@/features/app/store";
import { useModal } from "@/hooks/useModal";

import { Steps } from "../ui/steps";

const VerifyTwoFactor = () => {
  const { isOpen, closeModal, data } = useModal(EModalType.VERIFY_TWO_FACTOR);

  const { verifyTwoFactor, me } = useAppStore(
    useShallow((state) => ({
      verifyTwoFactor: state.verifyTwoFactor,
      me: state.me,
    })),
  );

  const [otp, setOtp] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const handleVerifyTwoFactor = () => {
    if (isSubmitting) return;

    setIsSubmitting(true);

    verifyTwoFactor(otp)
      .then((success) => {
        if (success) {
          closeModal();
        }

        setIsSubmitting(false);

        setOtp("");
      })
      .catch(() => {
        setOtp("");

        setIsSubmitting(false);
      });
  };

  const handleClose = () => {
    if (data?.closable) {
      closeModal();
      return;
    }

    return toast.error("You must verify your 2FA to continue.");
  };

  return (
    <Modal
      className="border border-modal-b bg-gray-main lg:!max-w-[300px]"
      isOpen={isOpen}
      onClose={handleClose}
      showHeader={false}
    >
      <div className="flex flex-col gap-5 p-4">
        <div className="flex w-full flex-col items-center justify-center gap-2">
          <div className="flex w-full items-center justify-center gap-2">
            <Icons.VerifyTwoFactor className="size-4 text-gold-main" />
            <div className="font-medium">Enter Verification Code</div>
          </div>
          <div className="text-center text-xs text-foreground">
            Enter the 6-digit code from your authenticator app.
          </div>
        </div>

        <OTPInput onChange={setOtp} value={otp} />

        <div className="flex w-full items-center">
          <Button
            className="w-full"
            disabled={otp.length !== 6}
            loading={isSubmitting}
            onClick={handleVerifyTwoFactor}
          >
            {me?.twoFactorEnabled ? "Verify" : "Enable"} 2FA
          </Button>
        </div>
        <Steps currentStep={2} totalSteps={2} />
      </div>
    </Modal>
  );
};

export { VerifyTwoFactor };
