import React from "react";
import { twMerge } from "tailwind-merge";

interface GameOverlayProps {
  eosBlockId: number | null;
  currentRound: number;
  isEnded: boolean;
  useRoundElapsedTime: {
    timeUntilNextRound: number;
    currentRoundDuration: number;
    currentRoundElapsedTime: number;
  };
  countdown: number;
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

export const GameOverlay: React.FC<GameOverlayProps> = ({
  eosBlockId,
  currentRound,
  isEnded,
  useRoundElapsedTime,
  countdown,
}) => {
  // Show EOS block waiting state
  if (eosBlockId !== null && currentRound === -1 && !isEnded) {
    return (
      <OverlayContainer>
        <span>Awaiting EOS block:</span>
        <span>{eosBlockId}</span>
      </OverlayContainer>
    );
  }

  // Show countdown state
  const showCountdown =
    useRoundElapsedTime.timeUntilNextRound <=
      useRoundElapsedTime.currentRoundDuration - 1000 &&
    !isEnded &&
    currentRound > 0;

  if (showCountdown) {
    return (
      <OverlayContainer>
        <span>Next round in:</span>
        <span className="tabular-nums">{countdown.toFixed(2)}s</span>
      </OverlayContainer>
    );
  }

  return null;
};

// Optional HOC for overlay animations
export const withOverlayAnimation = (
  WrappedComponent: React.ComponentType<GameOverlayProps>,
) => {
  const WithOverlayAnimation: React.FC<GameOverlayProps> = (props) => {
    const overlayClasses = twMerge(
      "transition-all duration-300 ease-in-out",
      props.isEnded ? "opacity-0" : "opacity-100",
    );

    return (
      <div className={overlayClasses}>
        <WrappedComponent {...props} />
      </div>
    );
  };

  WithOverlayAnimation.displayName = "WithOverlayAnimation";
  return WithOverlayAnimation;
};

// Export animated version if needed
export const AnimatedGameOverlay = withOverlayAnimation(GameOverlay);
