import Image from "next/image";
import { ICaseSkin } from "@/features/battles/types";
import { Icons } from "@/constants/icons";
import { commafy } from "@/utils/commafy";
import { getPriceColor } from "@/utils/priceToColor";
import React from "react";

interface CaseItemProps {
  item: ICaseSkin;
  scaleFactor: number;
  caseData: any;
}

const CaseItem = React.memo(
  ({ item, scaleFactor, caseData }: CaseItemProps) => {
    const borderColor = getPriceColor(item.price, caseData.skins);

    return (
      <div
        className={`group relative flex w-full flex-col items-center justify-center overflow-hidden rounded-lg border bg-gray-17/[.4] transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:border-gold-main hover:shadow-lg ${
          scaleFactor === 1 ? "h-32 md:h-40" : "h-28"
        }`}
        style={{ borderColor: `${borderColor}33` }}
      >
        <div
          className="absolute -left-7 -top-16 h-[53px] w-[181px] blur-[27px]"
          style={{
            background: `radial-gradient(50% 50% at 50% 50%, ${borderColor} 0%, ${borderColor}00 100%)`,
          }}
        />
        <div
          className="absolute bottom-0 left-0 h-1 w-full rounded-b-lg"
          style={{ backgroundColor: borderColor }}
        />
        <div
          className={`relative ${scaleFactor === 1 ? "h-16 w-24 md:h-20 md:w-28" : "h-14 w-20"}`}
        >
          <Icons.CsgoldVector className="absolute left-0 top-0 size-full" />
          <Image
            src={item.imageUrl}
            alt={item.name}
            fill
            className="object-contain transition-transform duration-300 will-change-transform group-hover:rotate-3"
          />
        </div>
        <span
          className={`mt-2 max-w-full truncate px-2 ${scaleFactor === 1 ? "text-xs" : "text-[11px]"} text-white`}
        >
          {item.name}
        </span>
        <span
          className={`mt-1 text-xs text-gray-400 opacity-0 transition-all duration-300 group-hover:opacity-100 ${
            scaleFactor !== 1 ? "hidden" : ""
          }`}
        >
          {(item.odds * 100).toFixed(2)}%
        </span>
        <div className="mt-1 flex items-center text-gold-main">
          <Icons.Coin
            className={`mr-1 ${scaleFactor === 1 ? "size-3" : "size-2.5"}`}
          />
          <span className={scaleFactor === 1 ? "text-xs" : "text-[11px]"}>
            {commafy(item.price)}
          </span>
        </div>
      </div>
    );
  },
);

export { CaseItem };
