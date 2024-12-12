import { AnimatePresence, motion } from "framer-motion";
import { Loader2 } from "lucide-react";
import type { ReactNode } from "react";
import { Loader } from "./loader";
import { twMerge } from "tailwind-merge";

const LoadingWrapper = ({
  loading,
  children,
  className,
}: {
  loading: boolean;
  children: ReactNode;
  className?: string;
}) => {
  return (
    <div className={"relative size-full"}>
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
