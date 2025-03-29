"use client";
// import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { type ReactNode, useEffect, useRef } from "react";

// import Snowfall from "react-snowfall";
// import { settings } from "@/utils/settings";
import Footer from "./footer";
import { Header } from "./header";
import { KYCInfo } from "./modals/kyc-info";

const PageWrapper = ({ children }: { children: ReactNode }) => {
  const pathname = usePathname();
  const containerRef = useRef<HTMLDivElement>(null);

  // This is for the scroll fix when changing pages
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
        <KYCInfo />
        <Header />
      </div>
      {/* <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        exit={{ opacity: 0 }}
        key={pathname}
      > */}
      <div className="app-h relative flex flex-col items-center py-4 transition-all lg:py-8">
        {children}
      </div>
      {/* </motion.div> */}
      <Footer />
      {/* {settings.eventMode === "xmas" && (
        <div className="pointer-events-none fixed inset-0 -z-50 opacity-30">
          <Snowfall
            style={{ background: "transparent" }}
            snowflakeCount={150}
          />
        </div>
      )} */}
    </div>
  );
};

export { PageWrapper };
