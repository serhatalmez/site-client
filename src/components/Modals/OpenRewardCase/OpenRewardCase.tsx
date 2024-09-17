"use client";

import React from "react";

import { Modal } from "@/components/Modal";
import { useModalContext } from "@/contexts/ModalContext/ModalContext";
import { EModalType } from "@/contexts/ModalContext/constants";

import "@/components/Modals/OpenRewardCase/OpenRewardCase.scss";
import Image from "next/image";
import Spinner from "@/app/battles/components/Spinner/Spinner";

const OpenRewardCase = () => {
  const { openedModals, toggleModal, data } = useModalContext();

  return (
    <Modal
      className="scoped-class-modal-open-reward-case"
      isOpen={openedModals.OPEN_REWARD_CASE === true}
      onClose={() => toggleModal(EModalType.OPEN_REWARD_CASE, "close")}
      showHeader={false}
    >
      <div className="header">
        <div className="ellipse" />
        <div className="content">
          <h2>RAKEBACK CASE</h2>
          <Image
            src="/assets/img/rewards/rakeback-case.png"
            alt="Rakeback Case"
            width={200}
            height={150}
          />
        </div>
        <div className="gradient-bg" />
      </div>
    </Modal>
  );
};

export { OpenRewardCase };
