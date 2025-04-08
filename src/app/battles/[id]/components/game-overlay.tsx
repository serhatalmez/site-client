import { AnimatePresence, motion } from "framer-motion";
import React from "react";
import { twMerge } from "tailwind-merge";

import { Loader } from "@/components/loader";
import type { ICaseBattle } from "@/features/battles/types";
import { Icons } from "@/constants/icons";
import { commafy } from "@/utils/commafy";
import { Button } from "@/components/ui/button";
import { useBattlesStore } from "@/features/battles/store";
import { EBattleMode } from "@/features/battles/constants";
import { useRouter } from "next/navigation";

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
      "absolute z-40 flex size-full items-center justify-center bg-dark-secondary/60 backdrop-blur-sm",
      className,
    )}
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.5, ease: "easeInOut" }}
  >
    <div className="flex flex-col items-center justify-center gap-3 text-foreground ">
      {children}
    </div>
  </motion.div>
);

export const GameOverlay: React.FC<GameOverlayProps> = ({ battle }) => {

  const router = useRouter();

  const createSameBattle = () => {
    if (!battle) return;

    useBattlesStore.setState({
      selectedCases: battle.cases || [],
      selectedVersus: battle.playerMode,
      selectedMode: battle.mode as EBattleMode,
      isGoldenSpin: battle.isGoldenSpin,
      isFastSpin: battle.isFastSpin,
    });

    router.push(`/battles/create`);
  };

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
      {
        battle?.state === "FINISHED" && (
          <OverlayContainer
            className="gap-3 size-full"
          >
            <span className="text-xs font-semibold text-yellow-2">WINNERS</span>
            <div
             className="flex items-center gap-2 text-sm font-bold text-white"
            >
              {
                battle.winners.winningTeamUsers.map((user, index) => (
                  <div
                    key={index}
                    className="text-lg"
                  >
                    { battle.users.find((u) => u.id === user)?.displayName }
                    { index === 0 && " &"}
                  </div>
                ))
              }
            </div>
            <span className="flex items-center gap-2 text-5xl font-bold text-green-1">
              <Icons.Coin className="size-10" />
              { commafy(battle.winners.amountPerPlayer) }
            </span>
            <Button onClick={createSameBattle} className="w-full">
              <Icons.Cases />
              Recreate Battle
            </Button>
            <div className="absolute rounded-full opacity-25 size-56 bg-green-1 -z-10 blur-3xl"></div>
          </OverlayContainer>
        )
      }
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
