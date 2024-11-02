"use client";

import { useEffect } from "react";
import Image from "next/image";

import { Button } from "@/components/ui/button";

import { ICase } from "@/features/battles/types";

import XIcon from "@/assets/icons/x.svg";
import MinusIcon from "@/assets/icons/minus.svg";
import PlusIcon from "@/assets/icons/plus.svg";

import { useModalContext } from "@/contexts/ModalContext";
import { EModalType } from "@/contexts/ModalContext/constants";
import { commafy } from "@/utils/commafy";
import { Icons } from "@/constants/icons";
import { twMerge } from "tailwind-merge";

const CreationCase = ({
  imageUrl,
  amount,
  price,
  name,
  updateAmount,
  removeCase,
  addCase,
  type,
  crate,
  skins,
  ...props
}: ICreationCaseProps) => {
  amount = amount || 0;
  const { toggleModal } = useModalContext();

  const handleInspector = () => {
    toggleModal(EModalType.CASE_INSPECTOR, "open", {
      crate: {
        imageUrl,
        price,
        name,
        type,
        ...props,
        items: skins.map((item) => ({
          id: item.skin.id,
          name: item.skin.name,
          imageUrl: item.skin.imageUrl,
          odds: item.odds,
          price: item.price,
          ticketEnd: item.ticketEnd,
          ticketStart: item.ticketStart,
        })),
      },
      previous: "CREATE",
    });
  };
  // `creation-case ${type && amount && amount > 0 ? type : ""}
  return (
    <div className="w-[210px] h-[270px] border border-gray-17 rounded-md bg-dark-secondary relative flex flex-col items-center justify-center gap-3 transition">
      {amount > 0 && (
        <Button
          variant={"secondary"}
          size="sm-icon"
          className="absolute top-2 right-2 z-20"
          onClick={removeCase}
        >
          <XIcon />
        </Button>
      )}
      <div
        className="relative mt-2.5 flex items-center justify-center h-[200px] w-[200px] cursor-pointer hover:rotate-6 hover:scale-105 transition-all"
        onClick={() => {
          handleInspector();
        }}
      >
        <Image
          className="z-1 absolute"
          src={imageUrl}
          alt={name}
          width={240}
          height={145}
          draggable={false}
        />
      </div>

      <div className="relative flex flex-col items-center gap-1 bottom-0">
        <span className="text-white font-semibold">{name}</span>
        <span className="text-gold-main flex items-center justify-end font-semibold">
          <Icons.Coin className="w-5 h-5 mr-1.5" />

          {commafy(price)}
        </span>
      </div>

      <div className="relative bottom-0 flex justify-center items-center h-12 pb-4">
        {amount === undefined || amount <= 0 ? (
          <Button
            variant={"secondary"}
            className="w-32"
            onClick={() => {
              addCase({
                ...{ imageUrl, price, name, type, ...props },
                amount: 1,
                skins: skins,
              });
            }}
          >
            Add Case
          </Button>
        ) : (
          <div className="flex border p-1 border-gray-17 rounded-md">
            <Button
              variant={"secondary"}
              size="sm-icon"
              onClick={() => {
                updateAmount(amount !== 0 ? amount - 1 : 0);
              }}
            >
              <MinusIcon />
            </Button>
            <input
              type="number"
              value={amount}
              className="w-12 text-white text-center"
              onChange={(e) => {
                const newAmount = parseInt(e.target.value, 10);

                if (newAmount < 0 || newAmount > 100) {
                  return;
                }

                updateAmount(newAmount);
              }}
            />
            <Button
              size="sm-icon"
              variant={"secondary"}
              onClick={() => {
                updateAmount(amount + 1);
              }}
            >
              <PlusIcon />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

interface ICreationCaseProps extends ICase {
  updateAmount: (amount: number) => void;
  removeCase: () => void;
  addCase: (newCase: ICase) => void;
  crate: ICase;
  skins: any[];
}

export { CreationCase };
