"use client";

import { usePathname } from "next/navigation";

export const SummerBackground = () => {
  const pathname = usePathname();
  const isLandingPage = pathname === "/" || pathname === "/landing";

  return (
    <div
      className={`
        pointer-events-none 
        absolute 
        inset-x-0 
        -top-32 
        z-0 
        h-screen 
        bg-top 
        bg-no-repeat 
        drop-shadow-md
        ${isLandingPage ? "opacity-55" : "opacity-20"}
      `}
      style={{
        backgroundImage: 'url("/assets/summer/summer-bg.webp")',
        backgroundSize: "100% 100%",
      }}
    />
  );
};
