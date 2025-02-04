import React from "react";
import { twMerge } from "tailwind-merge";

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
  <div
    className={twMerge(
      "absolute z-50 flex size-full items-center justify-center rounded-md bg-dark-secondary/60 backdrop-blur-sm",
      className,
    )}
  >
    <div className="flex h-[80px] w-[172px] flex-col items-center justify-center rounded-md border border-gray-secondary bg-dark-secondary text-sm text-white/40">
      {children}
    </div>
  </div>
);

export const GameOverlay: React.FC<GameOverlayProps> = ({ battle }) => {
  if (
    battle.eosBlockId !== null &&
    !battle.publicSeed &&
    battle.state === "FINISHED"
  ) {
    return (
      <OverlayContainer>
        <span>Awaiting EOS block:</span>
        <span>{battle.eosBlockId}</span>
      </OverlayContainer>
    );
  }

  // Show countdown state
  // const showCountdown =
  //   useRoundElapsedTime.timeUntilNextRound <=
  //     useRoundElapsedTime.currentRoundDuration - 1000 &&
  //   !isEnded &&
  //   currentRound > 0;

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
