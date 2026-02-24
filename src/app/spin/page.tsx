"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import GameHeader from "@/components/game-header";
import { useAppStore } from "@/features/app/store";
import { GameType } from "@/features/site/types";
import {
  type RouletteBet,
  RouletteColorsEnum,
  type RouletteRound,
  type RouletteRoundResponse,
  RouletteStatesEnum,
  type RoulleteProvablyFair,
} from "@/features/spin/types";
import { useSocket } from "@/hooks/useSocket";
import { getTimeOffset } from "@/utils/get-time-offset";

import { settings } from "@/utils/settings";
import { BetComponent } from "./components/bet-input-component";
import { Game } from "./components/game";
import { Header } from "./components/header/header";
import { ERoomType } from "@/features/app/constants/rooms";
import { socket } from "@/config/socket";

function SpinClient() {
  const [history, setHistory] = useState<number[]>([]);

  const [round, setRound] = useState<RouletteRound>({
    id: 0,
    state: RouletteStatesEnum.PREPARATION,
    result: null,
    wobble: 0,
    bets: {
      [RouletteColorsEnum.RED]: {},
      [RouletteColorsEnum.BLACK]: {},
      [RouletteColorsEnum.GOLD]: {},
      [RouletteColorsEnum.BAIT]: {},
    },
    provablyFair: {
      eosBlockId: null,
      serverSeed: "",
      publicSeed: "",
    },
  });

  const [counts, setCounts] = useState<Record<RouletteColorsEnum, number>>({
    [RouletteColorsEnum.RED]: 0,
    [RouletteColorsEnum.BLACK]: 0,
    [RouletteColorsEnum.GOLD]: 0,
    [RouletteColorsEnum.BAIT]: 0,
  });

  useEffect(() => {
    socket.emit("join_room", {
      roomType: ERoomType.SERVICE,
      value: "roulette",
    });

    return () => {
      socket.emit("leave_room", {
        roomType: ERoomType.SERVICE,
        value: "roulette",
      });
    };
  }, []);

  const [startingAt, setStartingAt] = useState<number>(0);

  const handleLastRoundInfo = useCallback(
    ({
      roundId,
      bets,
      timestamp,
      createdAt,
      last10Rolls,
      wobble,
      isFinished,
      counts,
      publicSeed,
      serverSeed,
      eosBlockId,
    }: RouletteRoundResponse) => {
      const offset = getTimeOffset(timestamp);

      setHistory(last10Rolls);
      setCounts(counts);
      setStartingAt(createdAt + 15 * 1000 - offset);

      setRound((prev) => ({
        ...prev,
        id: roundId,
        bets,
        provablyFair: {
          eosBlockId,
          serverSeed,
          publicSeed,
        },
      }));

      if (isFinished) {
        setRound((prev) => ({
          ...prev,
          wobble,
          state: RouletteStatesEnum.SPINNING,
          result: last10Rolls[0],
        }));

        setTimeout(() => {
          setRound((prev) => ({
            ...prev,
            state:
              prev.state !== RouletteStatesEnum.PREPARATION
                ? RouletteStatesEnum.FINISHED
                : RouletteStatesEnum.PREPARATION,
          }));
        }, 7000 - offset);
      }
    },
    [],
  );

  const handlePushBet = (bet: RouletteBet) => {
    setRound((prev) => ({
      ...prev,
      bets: {
        ...prev.bets,
        [bet.color]: {
          ...prev.bets[bet.color],
          [bet.id]: bet,
        },
      },
    }));
  };

  const handleUpdateRound = (update: RouletteRoundResponse) => {
    const offset = getTimeOffset(update.timestamp);

    if (update.startingAt) {
      setStartingAt(update.startingAt * 1000 - offset);

      setRound((prev) => ({
        ...prev,
        id: update.roundId,
        state: RouletteStatesEnum.PREPARATION,
        result: null,
        bets: {
          [RouletteColorsEnum.RED]: {},
          [RouletteColorsEnum.BLACK]: {},
          [RouletteColorsEnum.GOLD]: {},
          [RouletteColorsEnum.BAIT]: {},
        },
      }));
      return;
    }

    if (update.last10Rolls?.length && update.wobble !== undefined) {
      setRound((prev) => ({
        ...prev,
        id: update.roundId,
        wobble: update.wobble,
        state: RouletteStatesEnum.SPINNING,
        result: update.last10Rolls[0],
      }));

      const spinTimeout = setTimeout(() => {
        setHistory(update.last10Rolls);
        if (update.counts) {
          setCounts(update.counts);
        }

        setRound((prev) => ({
          ...prev,
          state:
            prev.state !== RouletteStatesEnum.PREPARATION
              ? RouletteStatesEnum.FINISHED
              : RouletteStatesEnum.PREPARATION,
        }));
      }, 6500 - offset);

      return () => clearTimeout(spinTimeout);
    }
  };

  const handleProvablyFair = ({
    eosBlockId,
    serverSeed,
  }: RoulleteProvablyFair) => {
    setRound((prev) => {
      const newState = {
        ...prev,
        provablyFair: {
          ...prev.provablyFair,
          eosBlockId: eosBlockId ?? prev.provablyFair.eosBlockId,
          serverSeed: serverSeed ?? prev.provablyFair.serverSeed,
        },
      };

      return newState;
    });
  };

  useSocket({
    event: "game:roulette:lastRoundInfo",
    handler: handleLastRoundInfo,
  });

  useSocket({
    event: "game:roulette:pushBet",
    handler: handlePushBet,
  });

  useSocket({
    event: "game:roulette:update",
    handler: handleUpdateRound,
  });

  useSocket({
    event: "game:roulette:hashedServerSeed",
    handler: handleProvablyFair,
  });

  useSocket({
    event: "game:roulette:eosId",
    handler: handleProvablyFair,
  });

  const { serverInfo } = useAppStore(
    useShallow((state) => ({
      serverInfo: state.serverInfo,
    })),
  );

  const isHistoryLoading = history.length === 0;
  const isCountsLoading = Object.values(counts).every((count) => count === 0);
  const isLoading = isHistoryLoading || isCountsLoading;
  const router = useRouter();

  if (!serverInfo) {
    return null;
  }

  if (settings.theme.disabledGames.includes("spin")) return router.push("/");

  return (
    <div className="flex min-h-[calc(100vh-60px)] w-full flex-col items-center">
      <GameHeader game={GameType.ROULETTE} />
      <Game
        round={round}
        startingAt={startingAt}
        history={history}
        counts={counts}
      />

      <Header
        history={history}
        counts={counts}
        round={round}
        isLoading={isLoading}
      />

      <BetComponent round={round} />
    </div>
  );
}

export default SpinClient;
