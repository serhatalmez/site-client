import React, { useState } from "react";
import { Modal } from "@/components/Modal";
import { Button } from "@/components/Button";
import { useModalContext } from "@/contexts/ModalContext";
import { EModalType } from "@/contexts/ModalContext/constants";
import "@/components/Sidebar/Chat/BlockUser/BlockUser.scss";
interface BlockUserProps {
  userName: string;
  userId: string;
  onBlockUser: (amount: string) => void;
}

const BlockUser: React.FC<BlockUserProps> = ({
  userName,
  userId,
  onBlockUser,
}) => {
  const { openedModals, toggleModal } = useModalContext();

  const handleBlockUser = () => {
    console.log(`Submitting block request for ${userName}`);
    onBlockUser(userId);
  };

  return (
    <Modal
      isOpen={openedModals[EModalType.BLOCK_USER]}
      onClose={() => toggleModal(EModalType.BLOCK_USER, "close")}
      title={`BLOCK ${userName.toUpperCase()}`}
      className="block-modal"
    >
      <div className="block-content">
        <div className="block-form">
          <div className="block-info">
            <p>
              You will now <span className="block-info-span"> block</span> the
              user. Are you sure you want to proceed ?
            </p>
          </div>
          <div className="buttons">
            <Button type="primary" onClick={handleBlockUser}>
              CONFIRM{" "}
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export { BlockUser };
