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
    <div className="hide-scrollbar relative flex size-full h-screen flex-col overflow-x-hidden">
      <div className="sticky top-0 z-[99] flex w-full justify-center border-b border-gray-secondary bg-dark-main">
        <Header />
      </div>

      <div className="relative flex grow transition-all">
        <span className="flex min-h-screen w-full justify-center py-4 lg:py-8">
          {children}
        </span>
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
