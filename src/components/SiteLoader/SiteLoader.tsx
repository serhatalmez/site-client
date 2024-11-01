"use client";

import { useAppContext } from "@/contexts/AppContext";
import { twMerge } from "tailwind-merge";

const SiteLoader = () => {
  const { isSiteLoading } = useAppContext();

  return (
    <div>
      <div
        className={twMerge(
          "w-screen h-screen absolute bg-black/80 flex items-center justify-center z-[99999999] top-0 left-0",
          !isSiteLoading && "invisible pointer-events-none"
        )}
      >
        <div className="w-40 h-40 animate-play-sprite bg-icon-sprite bg-no-repeat bg-center"></div>
      </div>
    </div>
  );
};

export { SiteLoader };
