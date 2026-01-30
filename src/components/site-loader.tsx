"use client";

import { twMerge } from "tailwind-merge";
import { useShallow } from "zustand/react/shallow";

import { useAppStore } from "@/features/app/store";

import SpritePlayer from "./sprite-player";

const SiteLoader = () => {
  return (
    <div
      className={twMerge(
        "fixed z-[99999999] flex h-screen w-screen items-center justify-center bg-dark-4",
      )}
    >
      <SpritePlayer
        src={"/assets/goldspin.png"}
        frameWidth={430}
        frameHeight={430}
        frameCount={76}
        fps={12}
        loop={true}
      />
    </div>
  );
};

export { SiteLoader };
