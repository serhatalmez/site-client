"use client";

import "@/components/Modals/MobileCart/MobileCart.scss";
import { useEffect, useState } from "react";
import { Modal } from "@/components/Modal";
import { useModalContext } from "@/contexts/ModalContext/ModalContext";
import { EModalType } from "@/contexts/ModalContext/constants";
import { Button } from "@/components/Button";
import Image from "next/image";
import { Cart } from "@/app/skinsback/components/Cart";

const MobileCart = () => {
  const { openedModals, toggleModal } = useModalContext();

  return (
    <Modal
      className="scoped-class-modal-enable-mobilecart"
      isOpen={openedModals.MOBILECART === true}
      onClose={() => toggleModal(EModalType.MOBILECART, "close")}
      showHeader={false}
    >
      <Cart />
    </Modal>
  );
};

export { MobileCart };
