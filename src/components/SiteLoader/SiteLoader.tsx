"use client";

import { useAppContext } from "@/contexts/AppContext";
import { twMerge } from "tailwind-merge";

const SiteLoader = () => {
  const { isSiteLoading } = useAppContext();

  if (!isSiteLoading) {
    return null;
  }

  return (
    <div
      className={twMerge(
        "w-screen h-screen fixed bg-black/80 flex items-center justify-center z-[99999999]"
      )}
    >
      <div className="w-40 h-40 animate-play-sprite bg-icon-sprite bg-no-repeat bg-center"></div>
    </div>
  );
};

export { SiteLoader };
