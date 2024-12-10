"use client";

import Image from "next/image";
import React from "react";

import ItemCard from "@/app/battles/components/item-card";
import { Modal } from "@/components/modal";
import { Icons } from "@/constants/icons";
import { EModalType } from "@/contexts/ModalContext";
import type { ICaseSkin } from "@/features/battles/types";
import { useModal } from "@/hooks/useModal";
import { getPriceColor } from "@/utils/price-to-color";

const CaseInspector = () => {
  const { isOpen, closeModal, data } = useModal(EModalType.CASE_INSPECTOR);

  return (
    <Modal
      isOpen={isOpen}
      onClose={closeModal}
      title={
        <div className="flex">
          <Image
            src={data?._case?.imageUrl}
            alt="Cases"
            width={90}
            height={54}
          />
          <div className="flex items-center gap-2 text-sm">
            <span className="flex items-center uppercase text-white/50">
              {data?._case?.name}
            </span>
            <span className="flex items-center gap-2">
              <Icons.Coin />
              {data?._case?.price}
            </span>
          </div>
        </div>
      }
    >
      {isOpen && data && (
        <div className="case-inspector">
          <div className="case-inspector-header">
            <div className="case-inspector-left-header"></div>
          </div>
          <div className="grid max-h-[500px] grid-cols-battle-cases gap-4 p-4">
            {data._case.skins?.map((item: ICaseSkin, index: number) => {
              item.color = getPriceColor(item.price, data._case.skins);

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
