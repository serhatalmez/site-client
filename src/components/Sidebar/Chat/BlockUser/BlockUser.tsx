"use client";

import React, { useState } from "react";
import { Modal } from "@/components/Modal";
import { Button } from "@/components/Button";
import { useModalContext } from "@/contexts/ModalContext";
import { EModalType } from "@/contexts/ModalContext/constants";
import "@/components/Sidebar/Chat/BlockUser/BlockUser.scss";
import { useChatContext } from "@/contexts/ChatContext/ChatContext";

const BlockUser = () => {
  const { onBlockUser } = useChatContext();
  const { openedModals, toggleModal, data } = useModalContext();

  const user = data.BLOCK_USER.user;

  if (!user) {
    return null;
  }

  return (
    <Modal
      isOpen={openedModals[EModalType.BLOCK_USER]}
      onClose={() => toggleModal(EModalType.BLOCK_USER, "close")}
      title={`BLOCK ${user.displayName.toUpperCase()}`}
      className="block-modal"
    >
      <div className="block-content">
        <div className="block-form">
          <div className="block-info">
            <p>
              You will now <span className="block-info-span"> block</span>{" "}
              {user.displayName}. Are you sure you want to proceed ?
            </p>
          </div>
          <div className="buttons">
            <Button type="primary" onClick={() => onBlockUser(user.id)}>
              CONFIRM{" "}
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export { BlockUser };
