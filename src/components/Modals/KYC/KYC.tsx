"use client";

import SumsubWebSdk from "@sumsub/websdk-react";
import React from "react";

import { Modal } from "@/components/Modal";
import { EModalType } from "@/contexts/ModalContext/constants";
import { useModalContext } from "@/contexts/ModalContext/ModalContext";

const KYC = () => {
  const { openedModals, toggleModal, data } = useModalContext();

  return (
    <div className="fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2">
      <Modal
        className="w-[700px] rounded-lg border border-gray-main bg-gray-main"
        isOpen={openedModals.KYC === true}
        onClose={() => toggleModal(EModalType.KYC, "close")}
      >
        <div className="relative min-h-[400px] w-full p-4">
          <SumsubWebSdk
            accessToken={data.KYC.token}
            testEnv
            expirationHandler={() => {}}
          />
        </div>
      </Modal>
    </div>
  );
};

export { KYC };
