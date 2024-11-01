"use client";

import "@/components/Modals/CaseInspector/CaseInspector.scss";
import { Modal } from "@/components/Modal";
import React, { useEffect } from "react";
import { useModalContext } from "@/contexts/ModalContext";
import { EModalType } from "@/contexts/ModalContext/constants";
import Image from "next/image";
import ChipsIcon from "@/assets/icons/coin.svg";
import ItemCard from "@/app/battles/components/ItemCard/ItemCard";
import { ICaseSkin } from "@/features/battles/types";
import { Button } from "@/components/Button";
import XIcon from "@/assets/icons/x.svg";

const CaseInspector = () => {
  const { openedModals, toggleModal, data } = useModalContext();

  useEffect(() => {
    if (openedModals.CASE_INSPECTOR === true) {
      console.log(data.CASE_INSPECTOR);
    }
  }, [openedModals.CASE_INSPECTOR, data.CASE_INSPECTOR]);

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
      className="scoped-class-modal-case-inspector"
      isOpen={openedModals.CASE_INSPECTOR === true}
      onClose={() => toggleModal(EModalType.CASE_INSPECTOR, "close")}
      showHeader={false}
    >
      {openedModals.CASE_INSPECTOR === true && data.CASE_INSPECTOR.crate && (
        <div className="case-inspector">
          {/*{data.CASE_INSPECTOR.crate.amount}*/}
          <div className="case-inspector-header">
            <div className="case-inspector-left-header">
              <Image
                src={data.CASE_INSPECTOR.crate.imageUrl}
                alt="Cases"
                width={90}
                height={54}
              />
              <div className="case-inspector-header-info">
                <span className="title">{data.CASE_INSPECTOR.crate.name}</span>
                <span className="description gradient-primary price">
                  <ChipsIcon />
                  {data.CASE_INSPECTOR.crate.price}
                </span>
              </div>
            </div>
            <Button className="close-btn" onClick={handleClose}>
              <XIcon />
            </Button>
          </div>
          <div className="case-inspector-items">
            {data.CASE_INSPECTOR.crate.items.map(
              (
                item: ICaseSkin | undefined,
                index: React.Key | null | undefined
              ) => (
                <React.Fragment key={index}>
                  <ItemCard item={item} />
                </React.Fragment>
              )
            )}
          </div>
        </div>
      )}
    </Modal>
  );
};

export { CaseInspector };
