import { AnimatePresence, motion } from "framer-motion";
import React from "react";
import { twMerge } from "tailwind-merge";

import { Loader } from "@/components/loader";
import type { ICaseBattle } from "@/features/battles/types";

interface GameOverlayProps {
  battle: ICaseBattle;
}

interface OverlayContainerProps {
  children: React.ReactNode;
  className?: string;
}

const OverlayContainer: React.FC<OverlayContainerProps> = ({
  children,
  className,
}) => (
  <motion.div
    className={twMerge(
      "absolute z-50 flex size-full items-center justify-center bg-dark-secondary/60 backdrop-blur-sm",
      className,
    )}
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.5, ease: "easeInOut" }}
  >
    <div className="flex flex-col items-center justify-center text-foreground">
      {children}
    </div>
  </motion.div>
);

export const GameOverlay: React.FC<GameOverlayProps> = ({ battle }) => {
  return (
    <AnimatePresence>
      {battle.eosBlockId !== null && !battle.publicSeed && (
        <OverlayContainer>
          <Loader />
          <span className="mt-4">Awaiting EOS block</span>
          <span className="font-bold text-gold-main">{battle.eosBlockId}</span>
        </OverlayContainer>
      )}

      {!battle.spin &&
        battle.state === "PLAYING" &&
        battle.eosBlockId &&
        battle.publicSeed && (
          <OverlayContainer>
            <Loader />
            <span className="mt-4 font-bold text-white">
              Waiting next round
            </span>
          </OverlayContainer>
        )}
    </AnimatePresence>
  );

  // if (showCountdown) {
  //   return (
  //     <OverlayContainer>
  //       <span>Next round in:</span>
  //       <span className="tabular-nums">{countdown.toFixed(2)}s</span>
  //     </OverlayContainer>
  //   );
  // }

  return null;
};
