"use client";

import { i18n } from "@lingui/core";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useShallow } from "zustand/react/shallow";

import { Modal } from "@/components/modal";
import { useAppStore } from "@/features/app/store";
import type { IEnableTwoFactor } from "@/features/auth/types";
import { EModalType } from "@/features/modal/types";
import useClipboard from "@/hooks/useClipboard";
import { useModal } from "@/hooks/useModal";
import CloseIcon from "@/icons/close.svg";
import Hidden from "@/icons/hidden.svg";
import Locked from "@/icons/tier_locked.svg";

import { Loader } from "../loader";
import { OTPInput } from "../otp-input";
import { Input } from "../ui/input";

const EnableTwoFactor = () => {
  const enableTwoFactorModal = useModal(EModalType.ENABLE_TWO_FACTOR);
  const { enableTwoFactor } = useAppStore(
    useShallow((state) => ({
      enableTwoFactor: state.enableTwoFactor,
    })),
  );

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [data, setData] = useState<IEnableTwoFactor | null>(null);
  const { copy } = useClipboard();
  const [otp, setOtp] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const handleVerifyTwoFactor = () => {
    if (isSubmitting) return;

    setIsSubmitting(true);

    verifyTwoFactor(otp)
      .then((success) => {
        if (success) {
          enableTwoFactorModal.closeModal();
          toast.success("2FA enabled successfully!");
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
    if (!enableTwoFactorModal.isOpen) return;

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
  }, [enableTwoFactor, enableTwoFactorModal.isOpen]);

  useEffect(() => {
    if (data && otp.length === 6) {
      handleVerifyTwoFactor();
    }
  }, [otp, data]);

  const { verifyTwoFactor, me } = useAppStore(
    useShallow((state) => ({
      verifyTwoFactor: state.verifyTwoFactor,
      me: state.me,
    })),
  );

  return (
    <Modal
      isOpen={enableTwoFactorModal.isOpen}
      onClose={enableTwoFactorModal.closeModal}
      className="max-w-[475px] rounded-lg border-none bg-dark-1"
      showHeader={false}
    >
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Locked className="size-4 text-light-2" />
            <span className="text-sm font-semibold text-light-2">Enable 2FA</span>
          </div>
          <div
            className="cursor-pointer text-light-4 transition-colors hover:text-light-3"
            onClick={enableTwoFactorModal.closeModal}
          >
            <CloseIcon className="size-3" />
          </div>
        </div>
        <div className="flex w-full flex-col gap-4">
          <span className="text-xs font-semibold text-light-3">
            Account Token
          </span>
          <div className="flex w-full flex-col gap-2">
            <Input
              className="h-12 w-full"
              placeholder={i18n._({ id: "loading", message: "Loading..." })}
              value={data?.secret || "Loading..."}
              disabled={!data?.secret}
              readOnly
              onClick={() => {
                copy(data?.secret || "");
              }}
            />
            <div className="flex items-center gap-2.5">
              <Hidden className="size-4 text-light-4" />
              <span className="text-xs font-semibold text-light-4">
                Don’t share this code with anyone
              </span>
            </div>
          </div>
        </div>
        <div className="flex gap-6 rounded-lg bg-dark-3 p-4">
          <div className="flex flex-col justify-between">
            <span className="text-xs font-semibold text-light-2">
              Scan the following QR code with your authenticator app:
            </span>
            <OTPInput onChange={setOtp} value={otp} />
          </div>
          <div className="relative flex aspect-square size-36 items-center justify-center">
            {!isLoading ? (
              <Image
                alt="qr-code"
                className="rounded-sm"
                src={data?.qrCode || ""}
                fill
              />
            ) : (
              <div className="flex size-full items-center justify-center rounded-sm bg-white">
                <Loader />
              </div>
            )}
          </div>
        </div>
      </div>
    </Modal>
  );
};
export default EnableTwoFactor;
export { EnableTwoFactor };
