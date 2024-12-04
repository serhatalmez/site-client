"use client";

import { twMerge } from "tailwind-merge";

import { useAppContext } from "@/contexts/AppContext";

const SiteLoader = () => {
  const { isSiteLoading } = useAppContext();

  if (!isSiteLoading) {
    return null;
  }

  return (
    <div
      className={twMerge(
        "fixed z-[99999999] flex h-screen w-screen items-center justify-center bg-gray-main",
      )}
    >
      <div className="size-40 animate-play-sprite bg-icon-sprite bg-center bg-no-repeat" />
    </div>
  );
};

export { SiteLoader };
