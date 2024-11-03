"use client";

import "@/components/Modals/KYC/KYC.scss";

import SumsubWebSdk from "@sumsub/websdk-react";
import React from "react";

import { Modal } from "@/components/Modal";
import { EModalType } from "@/contexts/ModalContext/constants";
import { useModalContext } from "@/contexts/ModalContext/ModalContext";

const KYC = () => {
  const { openedModals, toggleModal, data } = useModalContext();

  return (
    <Modal
      className="scoped-class-modal-verify-kyc"
      isOpen={openedModals.KYC === true}
      onClose={() => toggleModal(EModalType.KYC, "close")}
    >
      <SumsubWebSdk
        accessToken={data.KYC.token}
        testEnv
        className="sumsub"
        expirationHandler={() => {}}
      />
    </Modal>
  );
};

export { KYC };
