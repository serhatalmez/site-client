"use client";

import React from "react";

import ItemCard from "@/app/(csgold)/battles/[id]/components/item-cards/item-card";
import { Modal } from "@/components/modal";
import type { CaseSkinInterface } from "@/features/battles/types";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import { getPriceColorKey } from "@/utils/price-to-color";

const CaseInspector = () => {
  const { isOpen, closeModal, data } = useModal(EModalType.CASE_INSPECTOR);

  const sortedSkins = data?.content?.skins?.sort(
    (a: CaseSkinInterface, b: CaseSkinInterface) => b.price - a.price,
  );

  return (
    <Modal
      isOpen={isOpen}
      onClose={closeModal}
      title={data?.content?.name}
      className="pb-0 md:w-[600px] lg:w-[800px]"
    >
      {data && (
        <div className="grid size-full grid-cols-2 gap-3 overflow-y-auto pb-6 pr-2 md:max-h-[520px] md:grid-cols-3 lg:grid-cols-4">
          {sortedSkins?.map((item: CaseSkinInterface, index: number) => {
            item.color = getPriceColorKey(item.price, data.content?.price);
            // i remove caseUrl here so we dont leak the round result in battles.
            // it doesnt effect anything else
            item.caseUrl = undefined;

            return (
              <ItemCard
                key={index}
                item={{
                  ...item,
                  color: item.color,
                }}
              />
            );
          })}
        </div>
      )}
    </Modal>
  );
};

export default CaseInspector;
