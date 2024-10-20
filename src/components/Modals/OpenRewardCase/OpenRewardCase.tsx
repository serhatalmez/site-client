"use client";

import React from "react";

import { Modal } from "@/components/Modal";
import { useModalContext } from "@/contexts/ModalContext/ModalContext";
import { EModalType } from "@/contexts/ModalContext/constants";

import "@/components/Modals/OpenRewardCase/OpenRewardCase.scss";
import Image from "next/image";
// import Spinner from "@/app/battles/components/Spinner/Spinner";
import { Button } from "@/components/Button";
import ItemCard from "@/app/battles/components/ItemCard/ItemCard";

const OpenRewardCase = () => {
  const { openedModals, toggleModal, data } = useModalContext();

  console.log("data", data);

  return (
    <Modal
      className="scoped-class-modal-open-reward-case"
      isOpen={openedModals.OPEN_REWARD_CASE === true}
      onClose={() => toggleModal(EModalType.OPEN_REWARD_CASE, "close")}
      showHeader={false}
    >
      <div className="rewards-container">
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
        <div className="spinner">
          {/* <Spinner
            type="normal"
            state="SPINNING"
          /> */}
        </div>
        <Button type="primary">OPEN RANK CASE</Button>
        <span className="drops-info">
          You have a chance at unboxing one of the items listed below
        </span>
        <div className="drops-holder">
          <ItemCard />
        </div>
      </div>
    </Modal>
  );
};

export { OpenRewardCase };
