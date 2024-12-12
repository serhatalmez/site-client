"use client";

import SumsubWebSdk from "@sumsub/websdk-react";
import React from "react";

import { Modal } from "@/components/modal";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";

const KYC = () => {
  const { data, isOpen, closeModal } = useModal(EModalType.KYC);

  if (!data) return null;

  return (
    <div className="fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2">
      <Modal
        className="w-[700px] rounded-lg border border-gray-main bg-gray-main"
        isOpen={isOpen}
        onClose={() => closeModal()}
      >
        <div className="relative min-h-[400px] w-full p-4">
          <SumsubWebSdk
            accessToken={data.token}
            testEnv
            expirationHandler={() => {}}
          />
        </div>
      </Modal>
    </div>
  );
};

export { KYC };
