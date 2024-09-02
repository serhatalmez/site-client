"use client";

import React from "react";

import { Modal } from "@/components/Modal";
import { useModalContext } from "@/contexts/ModalContext/ModalContext";
import { EModalType } from "@/contexts/ModalContext/constants";

import "@/components/Modals/EnableTwoFactor/EnableTwoFactor.scss";

const EnableTwoFactor = () => {
  const { openedModals, toggleModal } = useModalContext();

  return (
    <Modal
      className="scoped-class-modal-enable-two-factor"
      isOpen={openedModals.ENABLE_TWO_FACTOR === true}
      onClose={() => toggleModal(EModalType.ENABLE_TWO_FACTOR, "close")}
      showHeader={false}
    >
      sa
    </Modal>
  );
};

export { EnableTwoFactor };
