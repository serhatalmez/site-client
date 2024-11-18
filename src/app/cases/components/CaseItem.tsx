import Image from "next/image";
import { ICaseSkin } from "@/features/battles/types";
import { Icons } from "@/constants/icons";
import { commafy } from "@/utils/commafy";
import { getPriceColor } from "@/utils/priceToColor";
import React from "react";
import { parseSkinName } from "@/utils/skinNameCleaner";

interface CaseItemProps {
  item: ICaseSkin;
  scaleFactor: number;
  caseData: any;
}

const CaseItem = React.memo(
  ({ item, scaleFactor, caseData }: CaseItemProps) => {
    const borderColor = getPriceColor(item.price, caseData.skins);
    const { weaponType, skinName } = parseSkinName(item.name);
    return (
      <div
        className={`group relative flex w-full flex-col items-center justify-between overflow-hidden rounded-lg border bg-gray-17/[.4] p-1.5 transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:border-gold-main hover:shadow-lg sm:p-2 md:p-2.5 ${
          scaleFactor === 1
            ? "h-28 sm:h-32 md:h-36 lg:h-44"
            : "h-24 sm:h-28 md:h-32"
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

        {/* Top spacing div */}
        <div className="h-1" />

        {/* Main content container */}
        <div className="flex w-full flex-col items-center">
          <div
            className={`relative ${
              scaleFactor === 1
                ? "sm:w-22 h-12 w-20 sm:h-14 md:h-16 md:w-24 lg:h-20 lg:w-28"
                : "sm:w-18 h-10 w-16 sm:h-12 md:h-14 md:w-20"
            }`}
          >
            <Icons.CsgoldVector className="absolute left-0 top-0 size-full" />
            <Image
              src={item.imageUrl}
              alt={item.name}
              fill
              className="object-contain transition-transform duration-300 will-change-transform group-hover:rotate-3"
            />
          </div>

          <div className="w-full px-1">
            <div
              className={`mt-1 w-full truncate text-center sm:mt-2 ${
                scaleFactor === 1
                  ? "text-[10px] sm:text-xs"
                  : "text-[9px] sm:text-[11px]"
              } text-white`}
            >
              {weaponType}
            </div>
            <div
              className={`w-full truncate text-center ${
                scaleFactor === 1
                  ? "text-[10px] sm:text-xs"
                  : "text-[9px] sm:text-[11px]"
              } text-white`}
            >
              {skinName}
            </div>
          </div>
        </div>

        {/* Bottom content container */}
        <div className="flex w-full flex-col items-center">
          <span
            className={`text-[10px] text-gray-400 opacity-0 transition-all duration-300 group-hover:opacity-100 sm:text-xs ${
              scaleFactor !== 1 ? "hidden" : ""
            }`}
          >
            {(item.odds * 100).toFixed(2)}%
          </span>
          <div className="mb-1 flex items-center text-gold-main">
            <Icons.Coin
              className={`mr-0.5 ${
                scaleFactor === 1 ? "size-2.5 sm:size-3" : "size-2 sm:size-2.5"
              }`}
            />
            <span
              className={
                scaleFactor === 1
                  ? "text-[10px] sm:text-xs"
                  : "text-[9px] sm:text-[11px]"
              }
            >
              {commafy(item.price)}
            </span>
          </div>
        </div>
      </div>
    );
  },
);

export { CaseItem };
