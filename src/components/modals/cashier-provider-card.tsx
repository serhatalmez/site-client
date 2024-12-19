"use client";

import Image from "next/image";
import React from "react";
import { twMerge } from "tailwind-merge";

interface IProviderCardProps {
  logo: string;
  name: string;
  description: string;
  multiplier: number;
  color: string;
  disabled?: boolean;
  onClick?: () => void;
}

const ProviderCard = ({
  logo,
  name,
  description,
  // multiplier,
  disabled,
  onClick,
}: IProviderCardProps) => {
  return (
    <div
      className={twMerge(
        "flex h-16 max-h-16 min-h-16 w-full items-center justify-between overflow-hidden rounded-md border border-gray-secondary bg-dark-secondary p-1 px-4",
        disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer",
      )}
      onClick={() => !disabled && onClick && onClick()}
    >
      <div>
        <Image src={logo} alt="provider-logo" width={50} height={0} />
      </div>
      <div className="flex h-full w-1/2 flex-col justify-center gap-1">
        <div className="whitespace-nowrap text-sm text-white/50">{name}</div>
        {description !== "" && (
          <div className="text-xs text-white/50">{description}</div>
        )}
      </div>
    </div>
  );
};

export { ProviderCard };
