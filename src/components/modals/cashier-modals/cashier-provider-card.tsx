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
  providers?: string[];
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

const ProviderCard = ({
  logo,
  name,
  disabled,
  onClick,
  className,
  active,
  providers,
  showProvider = false,
  acceptedPaymentMethods,
}: IProviderCardProps) => {
  const hasPaymentMethods = acceptedPaymentMethods
    ? acceptedPaymentMethods?.length > 0
    : false;

  return (
    <div
      className={cn(
        `relative flex h-14 w-full items-center overflow-hidden rounded-lg bg-light-5 py-3 px-4 gap-3 transition-colors duration-200`,
        disabled ? "cursor-not-allowed opacity-30 bg-dark-1" : "cursor-pointer",
        className,
        "group hover:bg-light-5",
      )}
      onClick={() => !disabled && onClick && onClick()}
    >
      <div className={cn("flex gap-3 items-center justify-center")}>
        <Image
          src={logo}
          alt="provider-logo"
          width={32}
          height={32}
          className="size-4 object-contain md:size-8 md:min-h-8 md:min-w-8"
          draggable={false}
        />
      </div>

      <div className="flex flex-col ">
        <div className="w-full truncate text-sm font-semibold text-light-1">
          {capitalizeWords(name)}
        </div>
        {showProvider && providers && (
          <div className={cn("text-[10px] font-medium truncate text-light-4")}>
            {providers
              .map(
                (provider) =>
                  provider.charAt(0).toUpperCase() +
                  provider.slice(1).toLowerCase(),
              )
              .join(", ")}
          </div>
        )}
      </div>
    </div>
  );
};
export default ProviderCard;
