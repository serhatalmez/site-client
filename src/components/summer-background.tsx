"use client";

import Image from "next/image";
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
      <Image
        src="/assets/summer/summer-bg.webp"
        alt="Summer background"
        fill
        className="drop-shadow-md"
        priority
        sizes="100vw"
        style={{
          objectFit: "fill",
          objectPosition: "top",
        }}
      />
    </div>
  );
};
