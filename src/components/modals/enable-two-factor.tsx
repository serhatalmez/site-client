"use client";

import { Copy } from "lucide-react";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { Modal } from "@/components/modal";
import { OTPInput } from "@/components/otp-input";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/features/app/store";
import { EModalType } from "@/features/modal/types";
import type { IEnableTwoFactor } from "@/features/user/types";
import useClipboard from "@/hooks/useClipboard";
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
  const { copy } = useClipboard();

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
      className="border border-modal-b bg-gray-main lg:!max-w-xl"
      isOpen={isOpen}
      onClose={closeModal}
      title={
        <div className="flex items-center gap-3">
          <h3 className="text-lg font-bold text-white-b">
            Setup Two Factor Authentication (2FA)
          </h3>
        </div>
      }
    >
      <div className="flex flex-col gap-2 p-4">
        <div className="flex w-full items-center justify-center">
          <div className="flex w-full items-center justify-center rounded-md border border-gray-secondary bg-dark-secondary py-4">
            {!isLoading && data && (
              <Image width={100} height={100} src={data.qrCode} alt="QR Code" />
            )}
          </div>
        </div>
        <div className="flex w-full flex-col items-center gap-2">
          {!isLoading && data && (
            <div className="flex w-full items-center justify-center gap-1 border border-gray-secondary bg-dark-secondary py-2">
              {data.secret}
              <Copy
                className="size-2 cursor-pointer text-foreground"
                onClick={() => copy(data.secret)}
              />
            </div>
          )}

          <div className="flex w-full items-center justify-center gap-1 border border-gray-secondary bg-dark-secondary py-2">
            <OTPInput onChange={setOtp} value={otp} />
          </div>
        </div>

        <Button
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
