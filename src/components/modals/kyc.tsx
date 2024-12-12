"use client";

import SumsubWebSdk from "@sumsub/websdk-react";
import React from "react";

import { Modal } from "@/components/modal";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";

const KYC = () => {
  const { data, isOpen, closeModal } = useModal(EModalType.KYC);

  return (
    <Modal className="w-[700px]" isOpen={isOpen} onClose={() => closeModal()}>
      <div className="relative min-h-[400px] w-full p-4">
        {data?.token && (
          <SumsubWebSdk accessToken={data.token} expirationHandler={() => {}} />
        )}
      </div>
    </Modal>
  );
};

export { KYC };
