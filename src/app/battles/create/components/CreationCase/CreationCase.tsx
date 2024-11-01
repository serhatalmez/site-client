"use client";

import { useEffect } from "react";
import Image from "next/image";

import { Button } from "@/components/Button";

import { ICase } from "@/features/battles/types";

import XIcon from "@/assets/icons/x.svg";
import MinusIcon from "@/assets/icons/minus.svg";
import PlusIcon from "@/assets/icons/plus.svg";

import "@/app/battles/create/components/CreationCase/CreationCase.scss";
import { useModalContext } from "@/contexts/ModalContext";
import { EModalType } from "@/contexts/ModalContext/constants";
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

  return (
    <div
      className={`creation-case ${type && amount && amount > 0 ? type : ""}`}
    >
      {amount > 0 && (
        <Button className="close-btn" onClick={removeCase}>
          <XIcon />
        </Button>
      )}
      <div
        className="images"
        onClick={() => {
          handleInspector();
        }}
      >
        <Image
          className="case-image"
          src={imageUrl}
          alt="Cases"
          width={240}
          height={145}
          draggable={false}
        />
        <Image
          src="/assets/img/games/battles/case-creation-logo.svg"
          alt="case creation logo"
          width={98}
          height={108}
        />
      </div>

      <div className="case-info">
        <span>{name}</span>
        <span className="gradient-primary price">
          <Image
            src="/assets/img/app/coin.svg"
            alt="chips"
            width={16}
            height={16}
            draggable={false}
          />
          {commafy(price)}
        </span>
      </div>
      <div className={`case-amount ${amount && amount > 0 ? "" : "add"}-case`}>
        {amount === undefined || amount <= 0 ? (
          <Button
            type="primary"
            onClick={() => {
              addCase({
                ...{ imageUrl, price, name, type, ...props },
                amount: 1,
                skins: skins,
              });
            }}
          >
            ADD CASE
          </Button>
        ) : (
          <>
            <Button
              onClick={() => {
                updateAmount(amount !== 0 ? amount - 1 : 0);
              }}
            >
              <MinusIcon />
            </Button>
            <input
              type="number"
              value={amount}
              onChange={(e) => {
                const newAmount = parseInt(e.target.value, 10);
                updateAmount(newAmount);
              }}
            />
            <Button
              onClick={() => {
                updateAmount(amount + 1);
              }}
            >
              <PlusIcon />
            </Button>
          </>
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
