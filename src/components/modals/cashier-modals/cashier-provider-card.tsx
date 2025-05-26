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
  active?: boolean;
  className?: string;
}

const capitalizeWords = (str: string) => {
  if (str && str.length > 4) {
    return str
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  }
  return str;
};

const NameToWidth: { [name: string]: number } = {
  "Credit Card": 40,
  "Gift Cards": 40,
};

// Constants for colors
const cryptoColros = {
  USDC: "border-2 border-[#2775CA50] bg-[#2775CA25]",
  USDT: "border-2 border-[#50AF9550] bg-[#243430]",
  ETH: "border-2 border-[#1E90FF50] bg-[#1E90FF25]",
  LTC: "border-2 border-[#94949450] bg-[#94949450]",
  BTC: "border-2 border-[#f69c3d50] bg-[#f69c3d25]",
};

const ProviderCard = ({
  logo,
  name,
  disabled,
  onClick,
  giftcard,
  className,
  active,
}: IProviderCardProps) => {
  return (
    <div
      className={twMerge(
        "flex h-14 max-h-14 min-h-14 w-full items-center justify-start overflow-hidden rounded-lg border border-[#1F222D] bg-dark-1 py-3 px-4 gap-3 transition-colors duration-300 ",
        disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer",
        active && cryptoColros[name as keyof typeof cryptoColros],
        giftcard && "flex-col max-h-full h-fit items-start p-3",
        className,
      )}
      onClick={() => !disabled && onClick && onClick()}
    >
      <Image
        src={logo}
        alt="provider-logo"
        width={NameToWidth[name] || 32}
        height={0}
        className={twMerge(giftcard && "size-full rounded")}
      />
      <div className="items-center justify-center ">
        <div className="whitespace-nowrap text-sm font-semibold text-white">
          {capitalizeWords(name)}
        </div>
      </div>
    </div>
  );
};

export default ProviderCard;
