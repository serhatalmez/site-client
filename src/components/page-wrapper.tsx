"use client";

import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import Snowfall from "react-snowfall";

import Footer from "./footer";

const PageWrapper = ({ children }: { children: ReactNode }) => {
  const pathname = usePathname();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      exit={{ opacity: 0 }}
      key={pathname}
    >
      <div className="app-h flex flex-col items-center py-4">{children}</div>
      <Footer />
      <div className="pointer-events-none fixed inset-0 -z-50 opacity-25">
        <Snowfall style={{ background: "transparent" }} snowflakeCount={200} />
      </div>
    </motion.div>
  );
};

export { PageWrapper };
