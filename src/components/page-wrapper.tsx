"use client";
import { usePathname } from "next/navigation";
import { type ReactNode, useEffect, useRef, useState } from "react";

import Footer from "./footer";
import { Header } from "./header/header";

const PageWrapper = ({ children }: { children: ReactNode }) => {
  const pathname = usePathname();
  const containerRef = useRef<HTMLDivElement>(null);
  const isMatchBetting = pathname?.startsWith("/match-betting");
  const [fadeClass, setFadeClass] = useState(
    isMatchBetting ? "opacity-0" : "opacity-0 translate-y-5",
  );

  useEffect(() => {
    setFadeClass(isMatchBetting ? "opacity-0" : "opacity-0 translate-y-5");
    const timeout = setTimeout(() => {
      setFadeClass(
        isMatchBetting
          ? "opacity-100 transition-opacity duration-300"
          : "opacity-100 translate-y-0 transition-all duration-300",
      );
    }, 10);

    if (containerRef.current) {
      containerRef.current.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }

    return () => clearTimeout(timeout);
  }, [pathname]);

  return (
    <div
      ref={containerRef}
      className="hide-scrollbar relative flex size-full flex-col overflow-x-hidden"
    >
      <div className="sticky top-0 z-[99] flex w-full justify-center  bg-transparent">
        <Header />
      </div>
      <div className="w-full">
        <div
          className={`hide-scrollbar flex min-h-[calc(100vh-60px)] w-full justify-center ${
            isMatchBetting ? "pt-4 pb-0 lg:py-8" : "py-4 lg:py-8"
          } ${fadeClass}`}
        >
          {children}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export { PageWrapper };
