"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import "@/components/Modals/Cashier/Components/Components.scss";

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
  multiplier,
  color,
  disabled,
  onClick,
}: IProviderCardProps) => {
  return (
    <div
      className="provider-card"
      {...(disabled
        ? { style: { opacity: 0.5, cursor: "not-allowed" } }
        : { style: { cursor: "pointer" } })}
      onClick={() => !disabled && onClick && onClick()}
    >
      <div
        className="provider-card__logo"
        {...(!disabled && {
          style: { filter: `drop-shadow(0px 0px 8px ${color}3E)` },
        })}
      >
        <Image src={logo} alt="provider-logo" width={48} height={48} />
      </div>
      <div className="provider-card__info">
        <div className="provider-card__name">{name}</div>
        {description !== "" && (
          <div className="provider-card__description">{description}</div>
        )}
      </div>
    </div>
  );
};

export { ProviderCard };
