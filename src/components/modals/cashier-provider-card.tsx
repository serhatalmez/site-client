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
  "Credit Card": 40,
  "Gift Cards": 40,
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
        "flex h-14 max-h-14 min-h-14 w-full items-center justify-start overflow-hidden rounded-lg border border-[#1F222D] bg-dark-1 py-3 px-4 gap-3",
        disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer",
      )}
      onClick={() => !disabled && onClick && onClick()}
    >
      <Image
        src={logo}
        alt="provider-logo"
        width={NameToWidth[name] || 32}
        height={0}
        className={twMerge(giftcard && "size-8 rounded-md")}
      />
      <div className="items-center justify-center ">
        <div className="whitespace-nowrap text-sm font-semibold text-white">
          {capitalizeWords(name)}
        </div>
      </div>
    </div>
  );
};

export { ProviderCard };
