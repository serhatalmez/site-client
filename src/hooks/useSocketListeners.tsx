import { useShallow } from "zustand/react/shallow";

import { useAppStore } from "@/features/app/store";
import type { INewBalance, INewXp } from "@/features/app/types";

import { useSocket } from "./useSocket";

export const useSocketListeners = () => {
  const { me, playSound } = useAppStore(
    useShallow((state) => ({
      me: state.me,
      playSound: state.playSound,
    })),
  );

  const setState = useAppStore.setState;

  const handleNewBalance = (data: INewBalance) => {
    setState((state) => ({
      me: state.me
        ? {
            ...state.me,
            wallet: {
              ...state.me.wallet,
              balance: data.balance,
            },
          }
        : null,
    }));
  };

  useSocket({
    event: "user:notify:newBalance",
    handler: handleNewBalance,
  });

  const handleNewXp = (data: INewXp) => {
    setState((state) => ({
      me: state.me
        ? {
            ...state.me,
            xp: data.xp,
            currentLevel: data.currentLevel,
            nextLevel: data.nextLevel,
            levelProgress: data.levelProgress,
          }
        : null,
    }));
  };

  useSocket({
    event: "user:notify:newXp",
    handler: handleNewXp,
  });
};
