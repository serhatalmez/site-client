"use client";

import Image from "next/image";
import React from "react";

import ItemCard from "@/app/battles/components/ItemCard/ItemCard";
import { Modal } from "@/components/Modal";
import { Icons } from "@/constants/icons";
import { useModalContext } from "@/contexts/ModalContext";
import { EModalType } from "@/contexts/ModalContext/constants";

const CaseInspector = () => {
  const { openedModals, toggleModal, data } = useModalContext();

  const handleClose = () => {
    if (openedModals.CASE_INSPECTOR === true) {
      toggleModal(EModalType.CASE_INSPECTOR, "close");
      if (data.CASE_INSPECTOR.previous === "CREATE") {
        toggleModal(EModalType.CASE_SELECTOR, "open");
      }
    }
  };

  return (
    <Modal
      isOpen={openedModals.CASE_INSPECTOR === true}
      onClose={() => toggleModal(EModalType.CASE_INSPECTOR, "close")}
      title={
        <div className="flex">
          <Image
            src={data.CASE_INSPECTOR._case.imageUrl}
            alt="Cases"
            width={90}
            height={54}
          />
          <div className="flex items-center">
            <span className="title">{data.CASE_INSPECTOR._case.name}</span>
            <span className="flex">
              <Icons.Coin />
              {data.CASE_INSPECTOR._case.price}
            </span>
          </div>
        </div>
      }
      className="max-w-[800px]"
    >
      {openedModals.CASE_INSPECTOR === true && data.CASE_INSPECTOR._case && (
        <div className="case-inspector">
          <div className="case-inspector-header">
            <div className="case-inspector-left-header"></div>
          </div>
          <div className="grid max-h-[500px] grid-cols-battle-cases gap-4 p-4">
            {data.CASE_INSPECTOR._case.skins.map((item, index) => (
              <React.Fragment key={index}>
                <ItemCard item={item} />
              </React.Fragment>
            ))}
          </div>
        </div>
      )}
    </Modal>
  );
};

export { CaseInspector };
