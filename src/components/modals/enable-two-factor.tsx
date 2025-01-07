"use client";

import { CopyIcon } from "lucide-react";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { Modal } from "@/components/modal";
import { Icons } from "@/constants/icons";
import { useAppStore } from "@/features/app/store";
import { EModalType } from "@/features/modal/types";
import type { IEnableTwoFactor } from "@/features/user/types";
import useClipboard from "@/hooks/useClipboard";
import { useModal } from "@/hooks/useModal";

import { LoadingWrapper } from "../loading-wrapper";
import { Button } from "../ui/button";

const EnableTwoFactor = () => {
  const enableTwoFactorModal = useModal(EModalType.ENABLE_TWO_FACTOR);
  const verifyTwoFactorModal = useModal(EModalType.VERIFY_TWO_FACTOR);
  const { enableTwoFactor } = useAppStore(
    useShallow((state) => ({
      enableTwoFactor: state.enableTwoFactor,
    })),
  );

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [data, setData] = useState<IEnableTwoFactor | null>(null);
  const { copy } = useClipboard();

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

  const handleNextStep = () => {
    enableTwoFactorModal.closeModal();
    verifyTwoFactorModal.openModal();
  };
  return (
    <Modal
      className="border border-modal-b bg-gray-main lg:!max-w-sm"
      isOpen={enableTwoFactorModal.isOpen}
      onClose={enableTwoFactorModal.closeModal}
      showHeader={false}
    >
      <div className="flex flex-col gap-7 p-4">
        <div className="flex w-full flex-col items-center justify-center gap-2">
          <div className="flex w-full items-center justify-center gap-2">
            <Icons.TwoFactor className="size-4 text-gold-main" />
            <div className="font-medium">Turn on 2-Step Verification</div>
          </div>
          <div className="text-xs text-foreground">
            Open your authenticator app and choose scan bar-code.
          </div>
        </div>
        <div className="flex w-full items-center justify-center">
          <div className="qr-border flex size-36 items-center justify-center">
            <LoadingWrapper
              parentClassName="flex items-center justify-center"
              className="flex items-center justify-center"
              loading={isLoading}
            >
              <Image
                alt="qr-code"
                className="rounded"
                height={128}
                src={data?.qrCode || ""}
                width={128}
              />
            </LoadingWrapper>
          </div>
        </div>
        <div className="flex w-full items-center justify-between gap-5">
          <div className="h-px w-full rounded-sm bg-foreground/50 opacity-35" />
          <span className="text-xs">OR</span>
          <div className="h-px w-full rounded-sm bg-foreground/50 opacity-35" />
        </div>
        <div className="flex w-full items-center justify-between gap-2">
          <div className="flex h-8 w-2/3 items-center justify-center rounded border border-gold-main bg-gray-main bg-qr-secret shadow-bet-inner">
            <span className="select-text text-[10px]">
              {data?.secret || "Loading..."}
            </span>
          </div>
          <Button
            variant={"secondary"}
            shadows={"secondary"}
            className="h-8 w-1/3 text-xs font-medium"
            onClick={() => copy(data?.secret || "")}
            size="sm"
          >
            <CopyIcon className="size-3" />
            Copy
          </Button>
        </div>
        <div className="flex w-full items-center">
          <Button className="w-full" onClick={handleNextStep}>
            Continue
          </Button>
        </div>
        <div className="flex w-full items-center justify-center gap-3">
          <div className="size-1.5 rounded-full bg-gold-main"></div>
          <div className="size-1.5 rounded-full bg-gray-secondary"></div>
        </div>
      </div>
    </Modal>
  );
};

export { EnableTwoFactor };
