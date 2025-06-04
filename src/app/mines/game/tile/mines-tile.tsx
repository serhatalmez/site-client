import React from "react";

import { edgeStyleMap, iconMap, innerStyleMap } from "./tile-styles";

type MinesTileProps = {
  isMine: boolean;
  onClick: () => void;
  isRevealed: boolean;
};

function MinesTile({ isMine, onClick, isRevealed }: MinesTileProps) {
  const type = isRevealed
    ? isMine
      ? "crab"
      : "fish"
    : isMine
      ? "crab"
      : "logo";

  return (
    <div
      className="group aspect-square w-full cursor-pointer"
      onClick={onClick}
    >
      <div className="relative isolate size-full">
        <div
          className={`absolute inset-0 z-0 rounded-[82px] shadow-[0px_5px_0px_#272B36] ${edgeStyleMap[type]}`}
        />
        <div
          className={`linear relative z-10 flex size-full items-center justify-center rounded-[82px] p-3.5 transition
            duration-300 group-hover:brightness-125 lg:p-6
            ${innerStyleMap[type]}`}
        >
          <div className="flex size-12 items-center justify-center pt-2 text-center lg:pt-1">
            {iconMap[type]}
          </div>
        </div>
      </div>
    </div>
  );
}

export default MinesTile;
