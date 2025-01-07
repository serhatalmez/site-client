import { AnimatePresence, motion } from "framer-motion";
import type { ReactNode } from "react";
import { twMerge } from "tailwind-merge";

import { Loader } from "./loader";

const LoadingWrapper = ({
  loading,
  children,
  className,
  parentClassName,
}: {
  loading: boolean;
  children: ReactNode;
  className?: string;
  parentClassName?: string;
}) => {
  return (
    <div className={twMerge("relative size-full", parentClassName)}>
      <AnimatePresence mode="wait">
        {loading ? (
          <Loader />
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0, y: 10 }}
            animate={{
              opacity: 1,
              y: 0,
              transition: {
                duration: 0.2,
                ease: "easeOut",
              },
            }}
            className={className}
            exit={{
              opacity: 0,
              y: -10,
              transition: {
                duration: 0.15,
                ease: "easeIn",
              },
            }}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export { LoadingWrapper };
