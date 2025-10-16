"use client";
import { usePathname } from "next/navigation";
import { type ReactNode, useEffect, useRef, useState } from "react";

import Footer from "./footer";
import { Header } from "./header/header";

const PageWrapper = ({ children }: { children: ReactNode }) => {
  const pathname = usePathname();
  const containerRef = useRef<HTMLDivElement>(null);
  const [fadeClass, setFadeClass] = useState("opacity-0 translate-y-5");
  const isMatchBetting =
    pathname.startsWith("/match-betting") || pathname.startsWith("/betby-h");
  const paddingYClass = isMatchBetting ? "" : "py-4 lg:py-8";
  const effectiveFadeClass = isMatchBetting ? "" : fadeClass;
  const overflowClass = isMatchBetting ? "" : "overflow-x-hidden";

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
      // mobile navbar pb-16
      data-page-wrapper="true"
      data-match-betting={isMatchBetting ? "true" : "false"}
      className={`hide-scrollbar relative flex size-full flex-col ${overflowClass} max-md:pb-16`}
    >
      <div className="sticky top-0 z-[99] flex w-full justify-center bg-transparent">
        <Header />
      </div>
      <div className="w-full">
        <div
          className={`hide-scrollbar flex min-h-[calc(100vh-60px)] w-full justify-center ${paddingYClass} ${effectiveFadeClass}`}
        >
          {children}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export { PageWrapper };
