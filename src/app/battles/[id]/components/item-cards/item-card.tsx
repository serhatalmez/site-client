import Image from "next/image";
import React, { useMemo } from "react";

import { ItemName } from "@/app/battles/components/item-name";
import { Imgproxy } from "@/components/imgproxy";
import { GRADE_TO_COLORS } from "@/features/battles/constants";
import type { CaseSkinInterface } from "@/features/battles/types";
import DiceNoBorder from "@/icons/dice_no_border.svg";
import { commafy } from "@/utils/commafy";
import { formatOdds } from "@/utils/format-odds";
import type { PRICE_COLORS } from "@/utils/price-to-color";

interface ItemCardProps {
  item?: CaseSkinInterface;
  upgrader?: boolean;
  onClick?: () => void;
}

const ItemCard = ({ item, upgrader, onClick }: ItemCardProps) => {
  const { colorSet, formattedOdds, formattedPrice } = useMemo(() => {
    if (!item) {
      return {
        colorSet: GRADE_TO_COLORS.unknown,
        backgroundImage: "",
        formattedOdds: "",
        formattedPrice: "",
      };
    }

    const colorSet =
      GRADE_TO_COLORS[item.color as keyof typeof PRICE_COLORS] ||
      GRADE_TO_COLORS.unknown;

    return {
      colorSet,
      formattedOdds: formatOdds(item.odds),
      formattedPrice: commafy(item.price),
    };
  }, [item]);

  if (!item) {
    return (
      <div className="group relative z-10 flex h-[230px] w-full cursor-pointer flex-col items-center justify-center overflow-hidden rounded-lg bg-dark-2 py-3 transition-all hover:brightness-110">
        <DiceNoBorder className="size-11 text-dark-2 md:size-20" />
      </div>
    );
  }

  return (
    <div
      className="group relative z-10 flex h-[230px] w-full cursor-pointer flex-col items-center justify-center overflow-hidden rounded-lg bg-dark-2 py-3 transition-all hover:brightness-110"
      style={{ "--main-color": colorSet.main } as React.CSSProperties}
      onClick={onClick}
    >
      {/* Glow effects */}

      <div className="flex w-full cursor-pointer items-center justify-center md:py-3">
        {!upgrader && (
          <div className="absolute left-0 top-0 flex w-full justify-end p-3">
            <div className="relative *:transition-opacity *:duration-200">
              <span className="absolute right-0 text-nowrap text-xs font-semibold text-light-3 opacity-0 group-hover:opacity-100  group-hover:delay-100">
                {item.ticketStart} - {item.ticketEnd}
              </span>
              <span className="absolute right-0 text-xs font-semibold text-light-3 group-hover:opacity-0">
                {formattedOdds}
              </span>
            </div>
          </div>
        )}

        <div className="relative z-[100] aspect-[106/97] h-[90px] w-full max-w-[120px]">
          <Imgproxy
            id={`item-card-${item.id}`}
            src={item.imageUrl}
            alt="item"
            className="absolute inset-0 size-full object-contain saturate-[150%]"
          />
        </div>
      </div>

      <div className="relative flex w-full flex-col items-center justify-center gap-1">
        {/* Stickers */}
        {item.additionalData?.stickers && (
          <div className="absolute -top-1/2 z-[100] flex w-full items-center justify-center gap-1.5">
            {item.additionalData.stickers.map(
              (sticker: { imageUrl: string; name: string }, index: number) => (
                <Imgproxy
                  key={index}
                  src={sticker.imageUrl}
                  alt={sticker.name}
                  className="size-6"
                  crop={{ width: 100, height: 100 }}
                />
              ),
            )}
          </div>
        )}

        <ItemName
          breakLine
          name={item.name}
          color={item.color}
          className="mb-1 w-full text-center"
        />

        <div className="flex flex-row items-center gap-2 text-white">
          <Image
            src="/icons/coin.svg"
            alt=""
            className="size-4"
            width={16}
            height={16}
          />
          <span className="text-sm font-bold">{formattedPrice}</span>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-1/2 w-full bg-gradient-to-t from-[var(--main-color)] to-transparent opacity-20 blur-md" />

      <div className="absolute inset-x-0 bottom-0 h-1 bg-[var(--main-color)]" />
    </div>
  );
};

export default ItemCard;
