import Image from "next/image";
import React from "react";

import { Icons } from "@/constants/icons";

interface ItemCardProps {
  imageUrl?: string;
  name?: string;
  category?: string;
  price?: number;
  odds?: number;
  accentColor?: string;
}

const ItemCard = ({
  imageUrl = "",
  name = "",
  category = "",
  price = 0,
  odds = 0,
  accentColor = "#35FFCC",
}: ItemCardProps) => {
  // Convert hex to rgba for gradient
  const hexToRGBA = (hex: string, alpha: number) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  };

  // Create gradient with proper color format
  const gradientBase = `radial-gradient(50% 50% at 50% 50%, ${accentColor} 0%, ${hexToRGBA(accentColor, 0)} 100%)`;

  return (
    <div className="relative h-24 w-72 overflow-hidden rounded border border-modal-b bg-gray-main shadow-crate">
      {/* Background glow effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-light to-transparent opacity-85" />

      {/* Content container */}
      <div className="relative flex h-full gap-4 p-4">
        {/* Image container with glow effects */}
        <div className="relative size-20">
          {/* First glow layer */}
          <div className="absolute left-0.5 top-0.5 size-[74px] rounded-full opacity-55">
            <div
              className="size-full rounded-full blur-[18px]"
              style={{
                background: gradientBase,
              }}
            />
          </div>

          {/* Second glow layer */}
          <div className="absolute left-0.5 top-0.5 size-[74px] rounded-full">
            <div
              className="size-full rounded-full blur-[16.5px]"
              style={{
                background: gradientBase,
              }}
            />
          </div>

          {/* Third glow layer */}
          <div className="absolute left-2.5 top-2 size-[61px] rounded-full">
            <div
              className="size-full rounded-full opacity-85 mix-blend-plus-lighter blur-[16.5px]"
              style={{
                background: gradientBase,
              }}
            />
          </div>

          {/* Image */}
          <Image
            src={imageUrl}
            alt={name}
            width={64}
            height={56}
            className="relative mt-4 h-14 w-16 object-contain"
          />
        </div>

        {/* Text content */}
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-1.5">
            <h3 className="text-sm font-medium text-white-b">{name}</h3>
            {category && <p className="text-white-d text-xs">{category}</p>}
          </div>

          {/* Price container */}
          <div className="flex items-center gap-2">
            <div className="flex size-4 items-center justify-center rounded-full bg-gold-stripe">
              <Icons.Coin className="size-4 text-white" />
            </div>
            <span className="text-sm font-bold text-gold-main">{price}</span>
          </div>
        </div>
      </div>

      {odds > 0 && (
        <div className="absolute bottom-1 right-1 rounded border border-modal-b bg-dark-main/5 px-2 py-1 text-xs text-white-b shadow-counter backdrop-blur-sm">
          {odds}%
        </div>
      )}

      {/* Bottom accent line */}
      <div
        className="absolute inset-x-0 bottom-0 h-0.5"
        style={{ backgroundColor: accentColor }}
      />
    </div>
  );
};

export { ItemCard };
