"use client";

import React, { useEffect } from "react";

import { Modal } from "@/components/Modal";

import { useAppContext } from "@/contexts/AppContext";
import SumsubWebSdk from "@sumsub/websdk-react";

import "@/components/Modals/KYC/KYC.scss";

const KYC = () => {
  const { openedModals, toggleModal, sumsubToken } = useAppContext();
  
  if (!sumsubToken) {
    return null;
  }

  return (
    <Modal
      className="scoped-class-modal-player-profile"
      isOpen={openedModals["KYC"] === true}
      onClose={() => toggleModal("KYC", "close")}
    >
      <SumsubWebSdk
        accessToken={sumsubToken}
        expirationHandler={() => {
          console.log("Token expired");
        }}
      />
    </Modal>
  );
};

export { KYC };
