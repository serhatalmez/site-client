"use client";

import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

export const SummerBackground = () => {
  const pathname = usePathname();
  const isLandingPage = pathname === "/" || pathname === "/landing";
  const hide =
    pathname.startsWith("/leaderboard") || pathname.startsWith("/rewards");

  return (
    <div
      className={cn(
        `bg-start absolute inset-0 mt-[-260px] 
        bg-[url('/assets/mines/mines-summer-background-1x.webp')] 
       [mask-image:linear-gradient(to_bottom,black_60%,transparent)] 
       md:bg-center bg-cover bg-fixed `,
        isLandingPage ? "opacity-55" : "opacity-20",
        hide ? "hidden" : "",
      )}
    />
  );
};
