"use client";

import Image from "next/image";
import React, { useEffect, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { Modal } from "@/components/modal";
import { OTPInput } from "@/components/otp-input";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/features/app/store";
import { EModalType } from "@/features/modal/types";
import type { IEnableTwoFactor } from "@/features/user/types";
import { useModal } from "@/hooks/useModal";

const EnableTwoFactor = () => {
  const { closeModal, isOpen } = useModal(EModalType.ENABLE_TWO_FACTOR);
  const { enableTwoFactor, verifyTwoFactor } = useAppStore(
    useShallow((state) => ({
      enableTwoFactor: state.enableTwoFactor,
      verifyTwoFactor: state.verifyTwoFactor,
    })),
  );

  const [otp, setOtp] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [data, setData] = useState<IEnableTwoFactor | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const fetchData = async () => {
      setIsLoading(true);
      const data = await enableTwoFactor();

      if (!data) {
        setIsLoading(false);
        return;
      }

      setData(data);
      setIsLoading(false);
    };

    fetchData();
  }, [enableTwoFactor, isOpen]);

  const handleEnableTwoFactor = () => {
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

  return (
    <Modal
      className="scoped-class-modal-enable-two-factor"
      isOpen={isOpen}
      onClose={closeModal}
      showHeader={false}
    >
      <div className="enable-two-factor">
        <h2 className="title">Setup Two Factor Authentication (2FA)</h2>

        <div className="qr-code-container">
          <div className="qr-code">
            {!isLoading && data && (
              <Image width={200} height={200} src={data.qrCode} alt="QR Code" />
            )}
          </div>
          {!isLoading && data && (
            <div className="secret-key">{data.secret}</div>
          )}
        </div>

        <ol className="instructions">
          <li>Install Authy or Google Authenticator</li>
          <li>Scan the QR above or enter the secret key manually</li>
          <li>Enter the 6-digit code below to verify & enable 2FA</li>
        </ol>

        <OTPInput onChange={setOtp} value={otp} />

        <Button
          className="enable-button"
          disabled={otp.length !== 6}
          loading={isSubmitting}
          onClick={handleEnableTwoFactor}
        >
          ENABLE
        </Button>
      </div>
    </Modal>
  );
};

export { EnableTwoFactor };
