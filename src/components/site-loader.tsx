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
        "fixed z-[99999999] flex h-screen w-screen items-center justify-center bg-gray-main transition-all",
      )}
    >
      <SpriteSheetAnimation
        frameDuration={14}
        height={360}
        location={"https://cdn.csgold.bet/assets/v2/logo_sprite.png"}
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
