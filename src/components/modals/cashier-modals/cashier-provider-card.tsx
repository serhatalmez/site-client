"use client";

import Image from "next/image";
import React from "react";

import { ProviderColorClasses } from "@/features/wallet/constants";
import { cn } from "@/lib/utils";

interface IProviderCardProps {
  logo: string;
  name: string;
  disabled?: boolean;
  onClick?: () => void;
  giftcard?: boolean;
  active?: boolean;
  className?: string;
  provider?: string;
  acceptedPaymentMethods?: {
    name: string;
    icon: string;
  }[];
  showProvider?: boolean;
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

// Constants for colors
const cryptoColors = {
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
  className,
  active,
  provider,
  showProvider = false,
  acceptedPaymentMethods,
}: IProviderCardProps) => {
  const hasPaymentMethods = acceptedPaymentMethods
    ? acceptedPaymentMethods?.length > 0
    : false;

  return (
    <div
      className={cn(
        `relative flex h-14 w-full items-center justify-between overflow-hidden rounded-lg bg-dark-1 py-3 px-4 gap-3 transition-colors duration-200`,
        disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer",
        active && cryptoColors[name as keyof typeof cryptoColors],
        className,
        "group hover:bg-light-5",
        hasPaymentMethods && "pt-1.5 px-2 gap-3",
      )}
      onClick={() => !disabled && onClick && onClick()}
    >
      <div
        className={cn(
          "flex gap-3 items-center justify-center",
          hasPaymentMethods && "gap-1.5  sm:mt-1 -mt-5 ",
        )}
      >
        <Image
          src={logo}
          alt="provider-logo"
          width={32}
          height={32}
          className="size-4 object-contain md:size-8"
          draggable={false}
        />
        <div className="w-full truncate text-[clamp(0.875rem,1vw,1rem)] font-medium text-white md:text-sm">
          {capitalizeWords(name)}
        </div>
      </div>

      {showProvider && provider && (
        <div
          className={cn(
            "text-xs rounded-full font-medium px-2 py-1 truncate",
            ProviderColorClasses[provider.toUpperCase()],
          )}
        >
          {provider.charAt(0).toUpperCase() + provider.slice(1).toLowerCase()}
        </div>
      )}
    </div>
  );
};
export default ProviderCard;
