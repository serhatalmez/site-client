/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Image from "next/image";

import MinusIcon from "@/assets/icons/minus.svg";
import PlusIcon from "@/assets/icons/plus.svg";
import XIcon from "@/assets/icons/x.svg";
import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";
import { useModalContext } from "@/contexts/ModalContext";
import { EModalType } from "@/contexts/ModalContext/constants";
import type { ICase } from "@/features/battles/types";
import { commafy } from "@/utils/commafy";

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
    <div className="relative flex h-[270px] w-[210px] flex-col items-center justify-center gap-3 rounded-md border border-gray-17 bg-dark-secondary transition">
      {amount > 0 && (
        <Button
          variant="secondary"
          size="sm-icon"
          className="absolute right-2 top-2 z-20"
          onClick={removeCase}
        >
          <XIcon />
        </Button>
      )}
      <div
        className="relative mt-2.5 flex size-[200px] cursor-pointer items-center justify-center transition-all hover:rotate-6 hover:scale-105"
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

      <div className="relative bottom-0 flex flex-col items-center gap-1">
        <span className="font-semibold text-white">{name}</span>
        <span className="flex items-center justify-end font-semibold text-gold-main">
          <Icons.Coin className="mr-1.5 size-5" />

          {commafy(price)}
        </span>
      </div>

      <div className="relative bottom-0 flex h-12 items-center justify-center pb-4">
        {amount === undefined || amount <= 0 ? (
          <Button
            variant="secondary"
            className="w-32"
            onClick={() => {
              addCase({
                ...{ imageUrl, price, name, type, ...props },
                amount: 1,
                skins,
              });
            }}
          >
            Add Case
          </Button>
        ) : (
          <div className="flex rounded-md border border-gray-17 p-1">
            <Button
              variant="secondary"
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
              className="w-12 text-center text-white"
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
              variant="secondary"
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
