"use client";

import { twMerge } from "tailwind-merge";
import { useShallow } from "zustand/react/shallow";

import { useAppStore } from "@/features/app/store";

import { SpriteSheetAnimation } from "./sprite-sheet-animation";

const SiteLoader = () => {
  const { isSiteLoading } = useAppStore(
    useShallow((state) => ({ isSiteLoading: state.isSiteLoading })),
  );

  return (
    <div
      className={twMerge(
        isSiteLoading ? "opacity-100" : "opacity-0 pointer-events-none",
        "fixed z-[99999999] flex h-screen w-screen items-center justify-center bg-dark-4 transition-all",
      )}
    >
      <SpriteSheetAnimation
        frameDuration={1000 / 60}
        height={350}
        location={"/assets/summer/spritesheet.webp"}
        startFrame={0}
        totalFrames={156}
        isLooping={true}
        width={350}
        rows={12}
        columns={13}
      />
      {/* <SpriteSheetAnimation
        frameDuration={14}
        height={360}
        location={"/assets/logo_sprite.webp"}
        startFrame={0}
        totalFrames={150}
        isLooping={true}
        width={360}
        rows={14}
        columns={11}
      /> */}
    </div>
  );
};

export { SiteLoader };
