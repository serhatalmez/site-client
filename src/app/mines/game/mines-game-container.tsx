import React, { useRef } from "react";
import MinesPostgameScreen from "./screens/mines-postgame-screen";
import MinesTile from "./tile/mines-tile";
function MinesGameContainer() {
  return (
    <div
      className="relative flex w-[560px] max-size-[560px] bg-dark-2 border-dark-1
      border-2 rounded-[24px] text-center items-center justify-center
      p-[24px]"
    >
        <MinesPostgameScreen />
      <div className="grid grid-cols-5 gap-[10px]">
        {Array.from({ length: 25 }).map((_, i) => (
          <MinesTile key={i}  />
        ))}
      </div>
    </div>
  );
}

export default MinesGameContainer;