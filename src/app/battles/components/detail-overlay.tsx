/* eslint-disable @next/next/no-img-element */
import { Trans } from "@lingui/react/macro";
import Image from "next/image";

import type { CaseSkinInterface } from "@/features/battles/types";
import { cn } from "@/lib/utils";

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

  const stickersWithAmounts = itemData.additionalData?.stickers?.reduce(
    (acc, sticker) => {
      const existingSticker = acc.find((s) => s.name === sticker.name);
      if (existingSticker) {
        existingSticker.amount += 1;
      } else {
        acc.push({ ...sticker, amount: 1 });
      }
      return acc;
    },
    [] as { name: string; imageUrl: string; amount: number }[],
  );

  return (
    <div
      className={cn(
        `absolute z-[101] flex size-full flex-col justify-between items-center gap-1 overflow-hidden rounded-lg
       bg-dark-3/80  p-3 text-xs font-medium text-white backdrop-blur-sm opacity-0 transition-all duration-120 ease`,
        className,
      )}
    >
      <div className="flex w-full flex-col">
        <div className="font-semibold text-light-2">{itemData.caseName}</div>

        <div className="mb-[-2px] text-[8px] text-light-3">{grade?.trim()}</div>
        <div
          className={cn(
            "max-w-[120px] truncate text-[11px] text-light-2", // optional tweak when grade is missing
          )}
        >
          {mainName}
        </div>

        {stickersWithAmounts && (
          <>
            {stickersWithAmounts.map((sticker, index) => (
              <p key={index} className="text-[10px] leading-tight text-light-3">
                {sticker.name} (x{sticker.amount})
              </p>
            ))}
          </>
        )}
      </div>

      {itemData.caseUrl && itemData.caseName && (
        <Image
          src={itemData.caseUrl || ""}
          alt={itemData.caseName ?? "csgold case"}
          className="absolute left-1/2 top-1/2 w-full max-w-[200px] -translate-x-1/2 -translate-y-1/2 object-contain object-center"
          unoptimized
          width={48}
          height={48}
          priority
          draggable={false}
        />
      )}

      <div className="mb-1 mt-auto flex w-full flex-col justify-between text-light-2 md:flex-row md:gap-2">
        <div className="text-xxs flex flex-col">
          <div className="text-light-3 opacity-0 md:opacity-100">
            <Trans id="item.overlay.ticket_range">Ticket Range</Trans>
          </div>
          <div className="text-[8px]">
            {itemData.ticketStart} - {itemData.ticketEnd}
          </div>
        </div>
        <div className="text-xxs flex flex-row gap-1.5 md:flex-col md:gap-0">
          <div className="text-xxs -mt-px text-light-3 md:mt-0">
            <Trans id="item.overlay.odds">Odds</Trans>
          </div>
          <div className="text-[8px]">{(itemData.odds * 100).toFixed(2)}%</div>
        </div>
      </div>
    </div>
  );
}

export default DetailOverlay;
