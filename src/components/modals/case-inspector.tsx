"use client";

import React from "react";

import ItemCard from "@/app/battles/components/item-card";
import { Modal } from "@/components/modal";
import { EModalType } from "@/contexts/ModalContext";
import type { ICaseSkin } from "@/features/battles/types";
import { useModal } from "@/hooks/useModal";
import { getPriceColorKey } from "@/utils/price-to-color";

const CaseInspector = () => {
  const { isOpen, closeModal, data } = useModal(EModalType.CASE_INSPECTOR);

  const sortedSkins = data?.content?.skins?.sort(
    (a: ICaseSkin, b: ICaseSkin) => b.price - a.price,
  );

  return (
    <Modal isOpen={isOpen} onClose={closeModal} title={data?.content?.name}>
      {isOpen && data && (
        <div className=" max-h-[520px] ">
          <div className="grid grid-cols-case-items gap-6">
            {sortedSkins?.map((item: ICaseSkin, index: number) => {
              item.color = getPriceColorKey(item.price, data.content?.skins);

              return (
                <ItemCard
                  key={index}
                  item={{
                    ...item,
                    imageUrl: item.imageUrl
                      ? item.imageUrl
                      : (item.skin?.imageUrl ?? ""),
                    name: item.name ? item.name : (item.skin?.name ?? ""),
                    odds: item.odds,
                    price: item.price,
                    color: item.color,
                  }}
                />
              );
            })}
          </div>
        </div>
      )}
    </Modal>
  );
};

export { CaseInspector };
