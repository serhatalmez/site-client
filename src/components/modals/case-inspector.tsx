"use client";

import Image from "next/image";
import React from "react";

import ItemCard from "@/app/battles/components/item-card";
import { Modal } from "@/components/modal";
import { Icons } from "@/constants/icons";
import { EModalType } from "@/contexts/ModalContext";
import type { ICaseInspectorSkin, ICaseSkin } from "@/features/battles/types";
import { useModal } from "@/hooks/useModal";
import { getPriceColor } from "@/utils/price-to-color";

const CaseInspector = () => {
  const { isOpen, closeModal, data } = useModal(EModalType.CASE_INSPECTOR);

  return (
    <Modal
      isOpen={isOpen}
      onClose={closeModal}
      title={
        <div className="flex items-center">
          <Image
            src={data?.content?.imageUrl}
            alt="Cases"
            width={60}
            height={30}
          />

          <span className="flex items-center text-lg text-white">
            {data?.content?.name}
          </span>
        </div>
      }
    >
      {isOpen && data && (
        <div className="case-inspector">
          <div className="case-inspector-header">
            <div className="case-inspector-left-header"></div>
          </div>
          <div className="grid max-h-[500px] grid-cols-case-items gap-4 p-4">
            {data.content.skins?.map(
              (item: ICaseInspectorSkin, index: number) => {
                item.color = getPriceColor(item.price, data.content?.skins);

                return (
                  <React.Fragment key={index}>
                    <ItemCard
                      item={{
                        ...item,
                        imageUrl: item.skin.imageUrl,
                        name: item.skin.name,
                        odds: item.odds,
                        price: item.price,
                        color: item.color,
                      }}
                    />
                  </React.Fragment>
                );
              },
            )}
          </div>
        </div>
      )}
    </Modal>
  );
};

export { CaseInspector };
