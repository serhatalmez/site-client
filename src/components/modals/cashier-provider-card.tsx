"use client";

import Image from "next/image";
import React from "react";
import { twMerge } from "tailwind-merge";

interface IProviderCardProps {
  logo: string;
  name: string;
  disabled?: boolean;
  onClick?: () => void;
  giftcard?: boolean;
}

const capitalizeWords = (str: string) => {
  if (str.length > 4) {
    return str
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  }
  return str;
};

const NameToWidth: { [name: string]: number } = {
  ETH_ERC20: 20,
  BTC_BTC: 25,
  LTC_LTC: 25,
  "Credit Card": 50,
  "Gift Cards": 50,
};

const ProviderCard = ({
  logo,
  name,
  disabled,
  onClick,
  giftcard,
}: IProviderCardProps) => {
  return (
    <div
      className={twMerge(
        "flex flex-col h-28 max-h-28 min-h-28 w-full items-center justify-between overflow-hidden rounded-md border border-[#1F222D] bg-light-b",
        disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer",
      )}
      onClick={() => !disabled && onClick && onClick()}
    >
      <div className="relative flex size-full items-center justify-center overflow-hidden">
        <Image
          src={logo}
          alt="provider-logo"
          width={NameToWidth[name] || 30}
          height={0}
          className={twMerge(giftcard && "w-full absolute rounded-md")}
        />
      </div>
      <div className="flex h-8 max-h-8 min-h-8 w-full flex-col items-center justify-center bg-[#1F222D]">
        <div className="whitespace-nowrap text-xs font-medium text-white">
          {capitalizeWords(name)}
        </div>
      </div>
    </div>
  );
};

export { ProviderCard };
