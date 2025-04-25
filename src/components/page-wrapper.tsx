"use client";
import { usePathname } from "next/navigation";
import { type ReactNode, useEffect, useRef } from "react";

import Footer from "./footer";
import { Header } from "./header/header";

const PageWrapper = ({ children }: { children: ReactNode }) => {
  const pathname = usePathname();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      //smooth scroll to top
      containerRef.current.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  }, [pathname]);

  return (
    <div
      ref={containerRef}
      className="hide-scrollbar relative flex size-full flex-col overflow-x-hidden"
    >
      <div className="sticky top-0 z-[99] flex w-full justify-center border-b border-dark-1 bg-dark-4">
        <Header />
      </div>
      <div className="w-full">
        <div className="hide-scrollbar flex min-h-[calc(100vh-60px)] w-full justify-center py-4 lg:py-8">
          {children}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export { PageWrapper };
