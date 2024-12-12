import { useEffect } from "react";
import { useShallow } from "zustand/react/shallow";

import { socket } from "@/config/socket";
import { useAppStore } from "@/features/app/store";
import type { INewBalance, INewXp } from "@/features/app/types";

export const useSocketListeners = () => {
  const { me, playSound } = useAppStore(
    useShallow((state) => ({
      me: state.me,
      playSound: state.playSound,
    })),
  );

  const setState = useAppStore.setState;

  useEffect(() => {
    if (!socket || !me) return;

    socket.on("user:notify:newBalance", (data: INewBalance) => {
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
    });

    socket.on("user:notify:newXp", (data: INewXp) => {
      setState((state) => {
        if (!state.me) return { me: null };

        return {
          me: {
            ...state.me,
            xp: data.xp,
            currentLevel: data.currentLevel,
            nextLevel: data.nextLevel,
            levelProgress: data.levelProgress,
          },
        };
      });
    });

    // Cleanup
    return () => {
      socket.off("user:notify:newBalance");
      socket.off("user:notify:newXp");
    };
  }, [me, setState, playSound]);
};
