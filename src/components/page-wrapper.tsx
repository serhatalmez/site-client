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
      containerRef.current.scrollTop = 0;
    }
  }, [pathname]);

  return (
    <div
      ref={containerRef}
      className="hide-scrollbar relative flex size-full h-screen flex-col overflow-x-hidden"
    >
      <div className="sticky top-0 z-[99] flex w-full justify-center border-b border-gray-secondary bg-dark-main">
        <Header />
      </div>
      {/* <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        exit={{ opacity: 0 }}
        key={pathname}
      > */}
      <div className="app-h relative flex flex-col items-center overflow-y-auto py-4 transition-all lg:py-8">
        {children}
      </div>
      <div className="shrink-0">
        <div className="sticky bottom-0 z-[99] flex w-full justify-center border-t border-gray-secondary bg-dark-main">
          <Footer />
        </div>
      </div>
    </div>
  );
};

export { PageWrapper };
