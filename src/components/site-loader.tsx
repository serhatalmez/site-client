"use client";

import { twMerge } from "tailwind-merge";
import { useShallow } from "zustand/react/shallow";

import { useAppStore } from "@/features/app/store";

import { SpriteSheetAnimation } from "./sprite-sheet-animation";

const SiteLoader = () => {
  return (
    <div
      className={twMerge(
        "fixed z-[99999999] flex h-screen w-screen items-center justify-center bg-dark-4",
      )}
    >
      <SpriteSheetAnimation
        frameDuration={14}
        height={360}
        location={"/assets/logo_sprite.webp"}
        startFrame={0}
        totalFrames={150}
        isLooping={true}
        width={360}
        rows={14}
        columns={11}
      />
    </div>
  );
};

export { SiteLoader };
