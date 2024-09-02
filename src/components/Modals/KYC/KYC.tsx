"use client";

import React from "react";

import { Modal } from "@/components/Modal";
import { useModalContext } from "@/contexts/ModalContext/ModalContext";
import { EModalType } from "@/contexts/ModalContext/constants";

import SumsubWebSdk from "@sumsub/websdk-react";

const KYC = () => {
  const { openedModals, toggleModal } = useModalContext();

  return (
    <Modal
      className="scoped-class-modal-player-profile"
      isOpen={openedModals.KYC === true}
      onClose={() => toggleModal(EModalType.KYC, "close")}
    >
      <SumsubWebSdk
        accessToken={""}
        expirationHandler={() => {
          console.log("Token expired");
        }}
      />
    </Modal>
  );
};

export { KYC };
