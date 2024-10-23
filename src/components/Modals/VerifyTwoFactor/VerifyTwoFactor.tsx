"use client";

import React, { useState } from "react";

import { Modal } from "@/components/Modal";
import { useModalContext } from "@/contexts/ModalContext/ModalContext";
import { EModalType } from "@/contexts/ModalContext/constants";

import "@/components/Modals/VerifyTwoFactor/VerifyTwoFactor.scss";
import { Button } from "@/components/Button";

import { useAppContext } from "@/contexts/AppContext";
import { OTPInput } from "@/components/OTPInput";

const VerifyTwoFactor = () => {
  const { openedModals, toggleModal } = useModalContext();
  const { verifyTwoFactor } = useAppContext();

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
          type="primary"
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
