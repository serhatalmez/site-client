"use client";

import { twMerge } from "tailwind-merge";
import { useShallow } from "zustand/react/shallow";

import { useAppStore } from "@/features/app/store";

import SpritePlayer from "./sprite-player";
import { SpriteSheetAnimation } from "./sprite-sheet-animation";

const SiteLoader = () => {
  return (
    <div
      className={twMerge(
        "fixed z-[99999999] flex h-screen w-screen items-center justify-center bg-dark-4",
      )}
    >
      <SpriteSheetAnimation
        src={"/assets/logo_sprite.webp"}
        frameDuration={30}
        className="!size-96"
        totalFrames={76}
        width={384}
        height={384}
        columns={10}
        loop={true}
      />
    </div>
  );
};

export { SiteLoader };
