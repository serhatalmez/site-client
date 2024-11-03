"use client";

import "@/components/Modals/MobileCart/MobileCart.scss";

import { Cart } from "@/app/skinsback/components/Cart";
import { Modal } from "@/components/Modal";
import { EModalType } from "@/contexts/ModalContext/constants";
import { useModalContext } from "@/contexts/ModalContext/ModalContext";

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
