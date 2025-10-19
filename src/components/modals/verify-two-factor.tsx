"use client";

import { Trans } from "@lingui/react/macro";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useShallow } from "zustand/react/shallow";

import { Modal } from "@/components/modal";
import { useAppStore } from "@/features/app/store";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";

import { OTPInput } from "../otp-input";

const VerifyTwoFactor = () => {
  const verifyTwoFactorModal = useModal(EModalType.VERIFY_TWO_FACTOR);
  const [otp, setOtp] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const handleVerifyTwoFactor = () => {
    if (isSubmitting) return;

    setIsSubmitting(true);

    verifyTwoFactor(otp)
      .then((success) => {
        if (success) {
          verifyTwoFactorModal.closeModal();
          toast.success("2FA verified successfully!");
        }

        setIsSubmitting(false);

        setOtp("");
      })
      .catch(() => {
        setOtp("");

        setIsSubmitting(false);
      });
  };

  useEffect(() => {
    if (verifyTwoFactorModal.isOpen && otp.length === 6) {
      handleVerifyTwoFactor();
    }
  }, [otp]);

  const { verifyTwoFactor, me } = useAppStore(
    useShallow((state) => ({
      verifyTwoFactor: state.verifyTwoFactor,
      me: state.me,
    })),
  );

  return (
    <Modal
      isOpen={verifyTwoFactorModal.isOpen}
      onClose={verifyTwoFactorModal.closeModal}
      className="rounded-lg border-none bg-dark-1 md:max-w-[350px]"
      title={<Trans id="modals.verify_two_factor.title">Verify 2FA</Trans>}
    >
      <div className="flex flex-col gap-6">
        <div className="flex gap-6 rounded-lg bg-dark-3 p-4">
          <div className="flex flex-col justify-between gap-3">
            <span className="text-xs font-semibold text-light-2">
              Please enter the 6-digit code from your authenticator app to
              verify your two-factor authentication.
            </span>
            <OTPInput onChange={setOtp} value={otp} />
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default VerifyTwoFactor;
