import Image from "next/image";
import React, { useMemo } from "react";

import { ItemName } from "@/app/battles/components/item-name";
import { Imgproxy } from "@/components/imgproxy";
import { GRADE_TO_COLORS } from "@/features/battles/constants";
import type { CaseSkinInterface } from "@/features/battles/types";
import Logo from "@/icons/logo.svg";
import { cn } from "@/lib/utils";
import { commafy } from "@/utils/commafy";
import { formatOdds } from "@/utils/format-odds";
import type { PRICE_COLORS } from "@/utils/price-to-color";
import { CoinDisplayer } from "./coin-displayer";

interface ItemCardProps {
  item?: CaseSkinInterface;
  upgrader?: boolean;
  onClick?: () => void;
  className?: string;
  showTickets?: boolean;
  index?: number;
}

const ItemCard = React.memo<ItemCardProps>(
  ({ item, upgrader, onClick, className, showTickets = true, index }) => {
    // Memoize computed values to prevent recalculation on every render
    const { colorSet, formattedOdds, formattedPrice } = useMemo(() => {
      if (!item) {
        return {
          colorSet: GRADE_TO_COLORS.unknown,
          formattedOdds: "",
          formattedPrice: "",
        };
      }

      const colorSet =
        GRADE_TO_COLORS[
          (item.color as keyof typeof PRICE_COLORS) || "unknown"
        ] || GRADE_TO_COLORS.unknown;

      return {
        colorSet,
        formattedOdds: formatOdds(item.odds),
        formattedPrice: commafy(item.price),
      };
    }, [item?.id, item?.color, item?.odds, item?.price]);

    // Memoize stickers rendering to prevent unnecessary re-renders
    const stickersElement = useMemo(() => {
      if (!item?.additionalData?.stickers?.length) return null;

      return (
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
      );
    }, [item?.additionalData?.stickers]);

    // Memoize CSS custom properties to prevent object recreation
    const customStyles = useMemo(
      () =>
        ({
          "--main-color": colorSet.main,
          order: index !== undefined ? index : "initial",
        }) as React.CSSProperties,
      [colorSet.main],
    );

    // Memoize ticket display to prevent re-renders
    const ticketDisplay = useMemo(() => {
      if (upgrader || !showTickets || !item) return null;

      return (
        <div className="absolute left-0 top-0 flex w-full justify-end p-3">
          <div className="relative *:transition-opacity *:duration-200">
            <span className="absolute right-0 text-nowrap text-xs font-semibold text-light-3 opacity-0 group-hover:opacity-100 group-hover:delay-100">
              {item.ticketStart} - {item.ticketEnd}
            </span>
            <span className="absolute right-0 text-xs font-semibold text-light-3 group-hover:opacity-0">
              {formattedOdds}
            </span>
          </div>
        </div>
      );
    }, [
      upgrader,
      showTickets,
      item?.ticketStart,
      item?.ticketEnd,
      formattedOdds,
    ]);

    if (!item) {
      return (
        <div
          className={cn(
            "group relative z-10 bg-dark-3 flex h-[230px] w-full cursor-pointer flex-col items-center justify-center overflow-hidden rounded-lg py-3 transition-all hover:brightness-110",
            className,
            index === 0 && "!rounded-t-none",
          )}
          style={customStyles}
        >
          <Logo className="size-11 text-dark-1 md:size-20" />
        </div>
      );
    }

    return (
      <div
        className={cn(
          "group relative z-10 flex h-[230px] w-full cursor-pointer flex-col items-center justify-center overflow-hidden rounded-lg bg-dark-3 py-3 transition-all hover:brightness-110",
          className,
          index === 0 && "rounded-t-none",
        )}
        style={customStyles}
        onClick={onClick}
      >
        <div className="flex w-full cursor-pointer items-center justify-center py-3">
          {ticketDisplay}

          <div className="relative z-[100] flex aspect-[106/97] h-[90px] w-full max-w-[120px] items-center justify-center">
            <div className="absolute size-10 rounded-full bg-[var(--main-color)] opacity-50 blur-lg" />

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
          {stickersElement}

          <ItemName
            breakLine
            name={item.name}
            color={item.color}
            className="mb-1 w-full text-center"
          />

          <CoinDisplayer amount={item.price} />
        </div>
      </div>
    );
  },
);

ItemCard.displayName = "ItemCard";

export default ItemCard;
