"use client";

import React, { useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { Modal } from "@/components/modal";
import { OTPInput } from "@/components/otp-input";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/features/app/store";
import { useModalStore } from "@/features/modal/store";
import { EModalType } from "@/features/modal/types";

const VerifyTwoFactor = () => {
  const { openedModals, toggleModal } = useModalStore(
    useShallow((state) => ({
      openedModals: state.openedModals,
      toggleModal: state.toggleModal,
    })),
  );
  const { verifyTwoFactor } = useAppStore(
    useShallow((state) => ({ verifyTwoFactor: state.verifyTwoFactor })),
  );

  const [otp, setOtp] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const handleVerifyTwoFactor = () => {
    if (isSubmitting) return;

    setIsSubmitting(true);

    verifyTwoFactor(otp)
      .then((success) => {
        if (success) {
          toggleModal(EModalType.VERIFY_TWO_FACTOR, "close");
        }

        setIsSubmitting(false);

        setOtp("");
      })
      .catch(() => {
        setOtp("");

        setIsSubmitting(false);
      });
  };

  return (
    <Modal
      className="scoped-class-modal-verify-two-factor"
      isOpen={openedModals.VERIFY_TWO_FACTOR === true}
      onClose={() => {}}
      showHeader={false}
    >
      <div className="verify-two-factor">
        <h2 className="title">Verify Two Factor Authentication (2FA)</h2>

        <p className="description">
          Please verify your two-factor authentication by entering the code from
          your authenticator app.
        </p>

        <OTPInput onChange={setOtp} value={otp} />

        <Button
          className="verify-button"
          disabled={otp.length !== 6}
          loading={isSubmitting}
          onClick={handleVerifyTwoFactor}
        >
          VERIFY
        </Button>
      </div>
    </Modal>
  );
};

export { VerifyTwoFactor };
