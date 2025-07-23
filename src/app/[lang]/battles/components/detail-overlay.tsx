/* eslint-disable @next/next/no-img-element */
import Image from "next/image";

import type { CaseSkinInterface } from "@/features/battles/types";
import Coin from "@/icons/coin.svg";
import { cn } from "@/lib/utils";
import { commafy } from "@/utils/commafy";

function DetailOverlay({
  itemData,
  className = " ",
}: {
  itemData: CaseSkinInterface;
  className: string;
}) {
  if (!itemData) {
    return null;
  }

  const nameMatch = itemData.name.match(/^(.*?)(\s*\(.*\))?$/);
  const mainName = nameMatch?.[1] ?? itemData.name;
  const grade = nameMatch?.[2] ?? null;

  return (
    <div
      className={cn(
        `absolute z-[101] flex size-full flex-col justify-between gap-1 overflow-hidden rounded-lg
       bg-black/50 px-1.5 pb-0.5 pt-1.5 text-xs font-medium text-white backdrop-blur-sm opacity-0 transition-all duration-120 ease`,
        className,
      )}
    >
      <div className="flex flex-col text-xs font-semibold">
        <div className="left-0 flex items-center gap-1 md:right-0 md:justify-end ">
          <Coin className="size-3" />
          <div className="text-xxs opacity-80">{commafy(itemData.price)}</div>
        </div>
      </div>

      <div className="absolute top-0 mt-[6px] flex-col">
        <div className=" font-semibold opacity-0 md:opacity-100">
          {itemData.caseName}
        </div>
        <div className="opacity-80 ">
          <div className="mb-[-2px] mt-0.5 text-[8px]">{grade?.trim()}</div>
          <div
            className={cn(
              !grade && " max-w-[90px] truncate text-xxs md:text-xs", // optional tweak when grade is missing
            )}
          >
            {mainName}
          </div>
        </div>
      </div>

      {itemData.caseUrl && itemData.caseName && (
        <Image
          src={itemData.caseUrl || ""}
          alt={itemData.caseName ?? "csgold case"}
          fill
          sizes="100%"
          className="size-3 object-contain object-center opacity-0 md:opacity-100"
          unoptimized
          priority
          draggable={false}
        />
      )}

      <div className="mb-1 mt-auto flex flex-col justify-between md:flex-row md:gap-2">
        <div className="text-xxs flex flex-col">
          <div className=" opacity-0 md:opacity-100 ">Ticket Range:</div>
          <div className="text-[8px] opacity-80">
            {itemData.ticketStart} - {itemData.ticketEnd}
          </div>
        </div>
        <div className="text-xxs flex flex-row gap-1.5 md:flex-col md:gap-0">
          <div className="text-xxs -mt-px md:mt-0 ">Odds</div>
          <div className="text-[8px] opacity-80">
            {(itemData.odds * 100).toFixed(2)}%
          </div>
        </div>
      </div>
    </div>
  );
}

export default DetailOverlay;
