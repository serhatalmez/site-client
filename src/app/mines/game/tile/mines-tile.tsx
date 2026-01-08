import React from "react";

import DiamondsShadow from "@/icons/diamonds_shadow.svg";
import { cn } from "@/lib/utils";
import { edgeStyleMap, iconMap, innerStyleMap } from "./tile-styles";

type MinesTileProps = {
  isMine: boolean;
  onClick: () => void;
  isRevealed: boolean;
  isPending: boolean;
};

function MinesTile({ isMine, onClick, isRevealed, isPending }: MinesTileProps) {
  const type = isRevealed ? (isMine ? "crab" : "fish") : "logo";

  return (
    <div
      className={cn(
        `group aspect-square active:scale-95 sm:size-full md:size-[72px] xl:size-[96px] 2xl:size-[128px] translate-y-0 cursor-pointer transition duration-200 hover:-translate-y-[2px] active:translate-y-0`,
      )}
      onClick={() => {
        if (!isRevealed && !isPending) {
          onClick();
        }
      }}
    >
      <div className="relative isolate size-full">
        <div
          className={`absolute inset-0 z-0 rounded-[16px] shadow-[0px_5px_0px_#272B36] ${edgeStyleMap[type]}`}
        />
        <div
          className={cn(
            `linear relative z-10 flex size-full items-center justify-center rounded-[16px] transition duration-300 group-hover:brightness-125`,
            innerStyleMap[type],
          )}
        >
          <div
            className={cn(
              "max-2xl:p-4 max-2xl:pt-5 2xl:pt-1",
              isPending && "animate-mines-tile-icon-pending repeat-infinite",
              isRevealed && "animate-mines-reveal-tile-icon",
            )}
          >
            {iconMap[type]}
          </div>
        </div>
      </div>
    </div>
  );
}

export default MinesTile;
