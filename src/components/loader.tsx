import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";

const Loader = () => {
  return (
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
        <Loader2 className="size-12 text-gold-main" />
      </motion.div>
    </motion.div>
  );
};

export { Loader };
