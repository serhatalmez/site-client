"use client";

import React from "react";

import { Modal } from "@/components/Modal";
import { useModalContext } from "@/contexts/ModalContext/ModalContext";
import { EModalType } from "@/contexts/ModalContext/constants";

import SumsubWebSdk from "@sumsub/websdk-react";

import "@/components/Modals/KYC/KYC.scss";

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
        testEnv={true}
        className="sumsub"
        expirationHandler={() => {
          console.log("Token expired");
        }}
      />
    </Modal>
  );
};

export { KYC };
