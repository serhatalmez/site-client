"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

import { settings } from "@/utils/settings";

const PageWrapper = ({ children }: { children: ReactNode }) => {
  const pathname = usePathname();

  return (
 
  );
};

export { PageWrapper };
