"use client";

import "@/components/Modals/Info/Info.scss";
import { Modal } from "@/components/Modal";
import { useModalContext } from "@/contexts/ModalContext/ModalContext";
import { EModalType } from "@/contexts/ModalContext/constants";
import { Button } from "@/components/Button";
import Image from "next/image";

const Info = () => {
  const { openedModals, toggleModal, data } = useModalContext();

  return (
    <Modal
      className="scoped-class-modal-enable-info"
      isOpen={openedModals.INFO === true}
      onClose={() => toggleModal(EModalType.INFO, "close")}
      showHeader={false}
    >
      <div className="info-modal-content">
        <div className="info-header">
          <div className="icon-wrapper">
            <span>{data?.INFO?.title}</span>
          </div>
          <div className="header-buttons">
            <Button
              className="close-mark"
              onClick={() => toggleModal(EModalType.INFO, "close")}
            >
              <Image
                src="/assets/img/modal/cashier/crypto/close-mark.svg"
                alt=""
                width={14}
                height={14}
              />
            </Button>
          </div>
        </div>
        <div className="info-content">
          <div className="info-description">{data.INFO.message}</div>
        </div>
      </div>
    </Modal>
  );
};

export { Info };
