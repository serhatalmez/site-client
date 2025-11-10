/* eslint-disable @next/next/no-img-element */
import Image from "next/image";
import React from "react";

import DetailOverlay from "@/app/(csgold)/battles/components/detail-overlay";
import { ItemName } from "@/app/(csgold)/battles/components/item-name";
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
  const itemData = item;
  const colorSet =
    GRADE_TO_COLORS[itemData?.color as keyof typeof PRICE_COLORS] ||
    GRADE_TO_COLORS.unknown;

  const color = itemData?.color?.toLowerCase() || "gray";

  const backgroundImage = `url(/assets/battles/glows/${color}.webp)`;

  const backgroundColor =
    colorSet?.background || GRADE_TO_COLORS.unknown.background;

  return (
    <div
      className={
        "group relative z-10 flex h-[230px] w-full cursor-pointer flex-col items-center justify-center overflow-hidden rounded-lg py-3 transition-all hover:brightness-110"
      }
      style={
        itemData
          ? {
              background: backgroundColor,
              border: "none",
              borderColor: "transparent",
            }
          : {
              background: backgroundColor,
              border: `1px solid #272D3C`,
            }
      }
      onClick={onClick}
    >
      {!itemData ? (
        <DiceNoBorder className="size-11 text-dark-2 md:size-20" />
      ) : (
        <>
          {/* glow */}
          <div
            className="mb-[60px] size-full -scale-100 rounded-full opacity-75 mix-blend-plus-lighter blur-lg md:size-[135px]"
            style={{
              position: "absolute",
              backgroundImage,
              backgroundPosition: "50% 50%",
              backgroundSize: "cover",
            }}
          />
          <div
            className="mb-[60px] size-full -scale-100 rounded-full opacity-75 mix-blend-plus-lighter blur-sm md:size-[64px]"
            style={{
              position: "absolute",
              backgroundImage,
              backgroundPosition: "50% 50%",
              backgroundSize: "cover",
            }}
          />

          {!upgrader && (
            <DetailOverlay
              itemData={itemData}
              className="group-hover:opacity-100"
            />
          )}
          <div
            className={
              "flex w-full cursor-pointer items-center justify-center md:py-3"
            }
          >
            {!upgrader && (
              <div
                className="absolute right-2 top-2 w-auto rounded-full px-2 py-1 text-[10px] font-semibold"
                style={{
                  background: colorSet.oddContainerBackground,
                  color: colorSet.oddContainerText,
                }}
              >
                {formatOdds(itemData.odds)}
              </div>
            )}

            <div className="relative z-[100] aspect-[106/97] h-[90px] w-3/4 max-w-[107px]">
              <Imgproxy
                id={`item-card-${itemData.id}`}
                src={itemData.imageUrl}
                alt="item"
                className="absolute inset-0 size-full object-contain saturate-[150%]"
              />
            </div>
          </div>

          <div className="relative flex w-full flex-col items-center justify-center gap-1">
            <div className="absolute -top-1/2 z-[100] flex w-full items-center justify-center gap-1.5">
              {itemData.additionalData?.stickers?.map((sticker, index) => (
                <Imgproxy
                  src={sticker.imageUrl}
                  alt={sticker.name}
                  key={index}
                  className="size-6"
                  crop={{
                    width: 100,
                    height: 100,
                  }}
                />
              ))}
            </div>
            <ItemName
              breakLine
              name={itemData.name}
              className="mb-1 w-full text-center"
            />

            <div className="flex flex-row items-center gap-1.5">
              <Image
                src="/icons/coin.svg"
                alt=""
                className="size-3.5"
                width={16}
                height={16}
              />
              <span className="text-xs font-bold text-yellow-2">
                {commafy(itemData.price)}
              </span>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default ItemCard;
