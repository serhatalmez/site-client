import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import React from "react";
import { twMerge } from "tailwind-merge";
import { useShallow } from "zustand/react/shallow";

import Spinner from "@/app/battles/[id]/components/spinner";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/features/app/store";
import type {
  EBattleMode,
  EBattlePlayerMode,
} from "@/features/battles/constants";
import { BattleSlots } from "@/features/battles/constants";
import { useBattlesStore } from "@/features/battles/store";
import type {
  IBattleUser,
  ICaseBattle,
  ICaseSkin,
} from "@/features/battles/types";

import { GameOverlay } from "./game-overlay";

interface SpinnerGridProps {
  battle: ICaseBattle;
  users: IBattleUser[];
  drops: ICaseSkin[][];
}

export const SpinnerGrid: React.FC<SpinnerGridProps> = ({
  battle,
  users,
  drops,
}) => {
  const router = useRouter();

  const { isTablet } = useAppStore(
    useShallow((state) => ({
      isTablet: state.isTablet,
    })),
  );

  const isEnded = battle.state === "FINISHED";

  const getSpinnerClass = (): string => {
    const baseClass = "relative flex items-center justify-center";
    const slotClasses: Record<number, string> = {
      2: "w-full",
      3: "last:w-full",
    };

    const versus = battle.playerMode as EBattlePlayerMode;

    const slotClass = slotClasses[BattleSlots[versus]];

    return twMerge(baseClass, slotClass, isEnded && "pointer-events-none z-10");
  };

  // const createSameBattle = () => {
  //   if (!battle) return;

  //   useBattlesStore.setState({
  //     selectedCases: battle.cases || [],
  //     selectedVersus: battle.playerMode,
  //     selectedMode: battle.mode as EBattleMode,
  //     isGoldenSpin: battle.isGoldenSpin,
  //     isFastSpin: battle.isFastSpin,
  //   });

  //   router.push(`/battles/create`);
  // };

  return (
    <div className="relative flex max-h-[343px] w-full items-center justify-center overflow-hidden rounded-lg border border-light-4  bg-gradient-to-b from-dark-main via-gray-secondary-100 to-dark-main md:h-[30rem] md:flex-row">
      {/* {isEnded && (
        <motion.div
          className="absolute bottom-0 z-10 w-48 pb-4 md:pb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        >
          <Button onClick={createSameBattle} className="w-full">
            Recreate Battle
          </Button>
        </motion.div>
      )} */}

      {users.map((user, i) => (
        <Spinner
          key={`spinner-${user.id}-${user.isBot ? "bot" : "user"}`}
          battle={battle}
          user={user}
          drops={drops[user.seat]}
          seat={i}
          type="BATTLE"
          isVertical={true}
          className={getSpinnerClass()}
        />
      ))}
      <GameOverlay battle={battle} />
    </div>
  );
};
