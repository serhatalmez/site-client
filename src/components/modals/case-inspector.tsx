"use client";

import React from "react";

import ItemCard from "@/components/item-card";
import { Modal } from "@/components/modal";
import type { CaseSkinInterface } from "@/features/battles/types";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import { getPriceColorKey } from "@/utils/price-to-color";
import { Imgproxy } from "../imgproxy";
import { Button } from "../ui/button";
import CloseIcon from "@/icons/close.svg";
import Coin from "@/icons/coin.svg";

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
      className="pb-0 md:w-[620px] lg:w-[960px] px-0"
    >
      <div className="flex w-full items-start justify-between px-4 mb-4">
        <div className="flex flex-row items-center gap-8">
          <Imgproxy
            src={data?.content?.imageUrl || ""}
            alt={data?.content?.name || ""}
            pictureClassName="-mr-16"
            className="w-64 rounded-md inline-block align-middle -mt-5 -mx-9"
          />
          <div className="flex flex-col gap-2">
            <p className="text-lg font-semibold text-light-3">
              {data?.content?.name}
            </p>
            <span className="font-semibold text-light-1 inline-flex items-center gap-2">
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
        <div className="grid size-full grid-cols-2 gap-3 overflow-y-auto px-4 pb-4 md:max-h-[650px] md:grid-cols-3 lg:grid-cols-5">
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
