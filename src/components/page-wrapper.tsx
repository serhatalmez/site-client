"use client";
import { usePathname } from "next/navigation";
import { type ReactNode, useEffect, useRef, useState } from "react";

import Footer from "./footer";
import { Header } from "./header/header";
import { SummerBackground } from "./summer-background";

const PageWrapper = ({ children }: { children: ReactNode }) => {
  const pathname = usePathname();
  const containerRef = useRef<HTMLDivElement>(null);
  const [fadeClass, setFadeClass] = useState("opacity-0 translate-y-5");

  useEffect(() => {
    setFadeClass("opacity-0 translate-y-5");
    const timeout = setTimeout(() => {
      setFadeClass("opacity-100 translate-y-0 transition-all duration-300");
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
      <SummerBackground />
      <div className="sticky top-0 z-[99] flex w-full justify-center border-b border-dark-1 bg-dark-4">
        <Header />
      </div>
      <div className="w-full">
        <div
          className={`hide-scrollbar flex min-h-[calc(100vh-60px)] w-full justify-center py-4 lg:py-8 ${fadeClass}`}
        >
          {children}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export { PageWrapper };
