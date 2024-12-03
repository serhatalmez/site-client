"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

import { settings } from "@/utils/settings";

const PageWrapper = ({ children }: { children: ReactNode }) => {
  const pathname = usePathname();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      exit={{ opacity: 0 }}
      key={pathname}
      className="relative flex flex-col items-center w-full min-h-screen"
    >
      {children}
      {settings.eventMode === "xmas" && (
        <Image
          src="/assets/v2/xmas/xmas-bg.webp"
          width={1920}
          height={1080}
          className="absolute object-cover w-screen h-screen bg-repeat opacity-50 mask-me-down -z-10"
          alt="xmas-bg"
        />
      )}
    </motion.div>
  );
};

export { PageWrapper };
