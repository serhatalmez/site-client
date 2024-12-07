"use client";

import Image from "next/image";
import React from "react";
import { useShallow } from "zustand/react/shallow";

import ItemCard from "@/app/battles/components/item-card";
import { Modal } from "@/components/modal";
import { Icons } from "@/constants/icons";
import { useModalStore } from "@/features/modal/store";
import { EModalType } from "@/features/modal/types";
import { getPriceColor } from "@/utils/price-to-color";

const CaseInspector = () => {
  const { openedModals, toggleModal, data } = useModalStore(
    useShallow((state) => ({
      openedModals: state.openedModals,
      toggleModal: state.toggleModal,
      data: state.data,
    })),
  );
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
          <div className="flex items-center gap-2 text-sm">
            <span className="flex items-center uppercase text-white/50">
              {data.CASE_INSPECTOR._case.name}
            </span>
            <span className="flex items-center gap-2">
              <Icons.Coin />
              {data.CASE_INSPECTOR._case.price}
            </span>
          </div>
        </div>
      }
    >
      {openedModals.CASE_INSPECTOR === true && data.CASE_INSPECTOR._case && (
        <div className="case-inspector">
          <div className="case-inspector-header">
            <div className="case-inspector-left-header"></div>
          </div>
          <div className="grid max-h-[500px] grid-cols-battle-cases gap-4 p-4">
            {data.CASE_INSPECTOR._case.skins?.map((item, index) => {
              item.color = getPriceColor(
                item.price,
                data.CASE_INSPECTOR._case.skins,
              );

              return (
                <React.Fragment key={index}>
                  <ItemCard item={item} />
                </React.Fragment>
              );
            })}
          </div>
        </div>
      )}
    </Modal>
  );
};

export { CaseInspector };
