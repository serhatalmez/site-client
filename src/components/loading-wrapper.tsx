import { AnimatePresence, motion } from "framer-motion";
import { Loader2 } from "lucide-react";
import type { ReactNode } from "react";

const LoadingWrapper = ({
  loading,
  children,
}: {
  loading: boolean;
  children: ReactNode;
}) => {
  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div
            key="loader"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{
              opacity: 1,
              scale: 1,
              transition: {
                duration: 0.15,
                ease: "easeOut",
              },
            }}
            exit={{
              opacity: 0,
              scale: 0.95,
              transition: {
                duration: 0.1,
                ease: "easeIn",
              },
            }}
            className="flex size-full items-center justify-center"
          >
            <motion.div
              animate={{
                rotate: 360,
              }}
              transition={{
                duration: 0.8,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              <Loader2 className="size-12 text-primary" />
            </motion.div>
          </motion.div>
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
