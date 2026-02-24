"use client";

import React from "react";

import ItemCard from "@/components/item-card";
import { Modal } from "@/components/modal";
import type { CaseSkinInterface } from "@/features/battles/types";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import CloseIcon from "@/icons/close.svg";
import Coin from "@/icons/coin.svg";
import { getPriceColorKey } from "@/utils/price-to-color";
import { Imgproxy } from "../imgproxy";
import { Button } from "../ui/button";

const CaseInspector = () => {
  const { isOpen, closeModal, data } = useModal(EModalType.CASE_INSPECTOR);

  const sortedSkins = data?.content?.skins?.sort(
    (a: CaseSkinInterface, b: CaseSkinInterface) => b.price - a.price,
  );

  return (
    <Modal
      isOpen={isOpen}
      onClose={closeModal}
      showHeader={false}
      className="!p-0 md:w-[620px] lg:w-[960px]"
    >
      <div className="flex w-full items-start justify-between gap-6 p-6">
        <div className="flex flex-row items-center gap-3">
          <Imgproxy
            src={data?.content?.imageUrl || ""}
            alt={data?.content?.name || ""}
            className="inline-block w-32 rounded-md align-middle"
          />
          <div className="flex flex-col gap-2">
            <p className="text-lg font-semibold text-light-3">
              {data?.content?.name}
            </p>
            <span className="inline-flex items-center gap-2 font-semibold text-light-1">
              <Coin className="size-[18px]" />
              {data?.content?.price?.toFixed(2)}
            </span>
          </div>
        </div>
        <Button
          variant="link"
          className="size-[34px]"
          onClick={() => {
            closeModal();
          }}
        >
          <CloseIcon className="size-[18px]" />
        </Button>
      </div>
      {data && (
        <div className="grid size-full max-h-[60vh] grid-cols-2 gap-3 overflow-y-auto overscroll-contain px-4 pb-4 md:max-h-[650px] md:grid-cols-3 lg:grid-cols-6">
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
