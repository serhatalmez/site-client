"use client";

import { SOUND_KEYS } from "@/constants/sounds";
import { soundManager } from "@/features/sound/sound-manager";
import React, { useState } from "react";

const iconMap: { [key: string]: React.ReactElement } = {
  logo: (
    <img
      src="/icons/logo-simple.svg"
      className="object-contain size-full text-white mix-blend-overlay opacity-70"
    />
  ),
  fish: (
    <img src="/mines/images/fish.webp" className="object-contain size-full" />
  ),
  crab: (
    <img src="/mines/images/crab.webp" className="object-contain size-full" />
  ),
};

const innerStyleMap: { [key: string]: string } = {
  logo: "bg-[radial-gradient(71.81%_71.81%_at_50%_0%,#4C5364_0%,#313643_100%)] shadow-[inset_0px_4px_4px_rgba(255,255,255,0.25)]",
  fish: "bg-[radial-gradient(71.81%_71.81%_at_50%_0%,#6A9BB6_0%,#3C569B_100%)] shadow-[0px_5px_0px_#2F467E,inset_0px_4px_4px_rgba(117,186,255,0.25)]",
  crab: "bg-[radial-gradient(71.81%_71.81%_at_50%_0%,#F7685B_0%,#9B3C3C_100%)] shadow-[0px_5px_0px_#7E2F2F,inset_0px_4px_4px_rgba(117,186,255,0.25)]",
};

const edgeStyleMap: { [key: string]: string } = {
  logo: "bg-[#313643]",
  fish: "bg-[#2C3A5E]",
  crab: "bg-[#7E2F2F]",
};

function MinesTile({ initialType = "logo" }: { initialType?: string; }) {
  const [type, setType] = useState(initialType);

  function handleHover () {
        console.log("hover")
    soundManager.play(SOUND_KEYS.MINES_TILE_HOVER)

  }

  return (
    <div
      className="w-full aspect-square group cursor-pointer"
      onClick={() => setType("crab")}
      onMouseEnter={handleHover }
    >
      <div className="relative isolate w-full h-full">
        <div
          className={`absolute inset-0 rounded-[82px] shadow-[0px_5px_0px_#272B36] z-0 ${edgeStyleMap[type]}`}
        />

        <div
          className={`relative z-10 flex items-center justify-center w-full h-full p-6 rounded-[82px]
            transition duration-300 linear group-hover:brightness-125
            ${innerStyleMap[type]}`}
        >
          <div className="size-12 flex items-center justify-center text-center pt-1">
            {iconMap[type]}
          </div>
        </div>
      </div>
    </div>
  );
}

export default MinesTile;
