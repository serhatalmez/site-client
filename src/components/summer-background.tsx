/* eslint-disable @next/next/no-img-element */
"use client";

import { usePathname } from "next/navigation";

export const SummerBackground = () => {
  const pathname = usePathname();
  const isLandingPage = pathname === "/" || pathname === "/landing";
  const hide =
    pathname.startsWith("/leaderboard") || pathname.startsWith("/rewards");

  return (
    <div
      className={`
        pointer-events-none 
        absolute 
        inset-x-0 
        -top-32 
        z-0 
        h-screen 
        ${isLandingPage ? "opacity-55" : "opacity-20"}
        ${hide ? "hidden" : ""}
      `}
    >
      <img
        src="/assets/summer/summer-bg.webp"
        alt="Summer background"
        className="size-full object-fill object-top drop-shadow-md"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
        }}
      />
    </div>
  );
};
