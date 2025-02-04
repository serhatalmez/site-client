"use client";

import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";

import { Game } from "@/app/plinko/components/game";
import { useAppStore } from "@/features/app/store";
import { getLastRounds } from "@/features/plinko/domain";
import { usePlinkoStore } from "@/features/plinko/store";
import type { IRoundResponse } from "@/features/plinko/types";
import { useSocket } from "@/hooks/useSocket";
import { generateSha256Hash } from "@/utils/generate-sha256-hash";

const PlinkoClient = () => {
  const { data: plinkoData } = useQuery({
    queryKey: ["GET_PLINKO_LAST_ROUNDS"],
    queryFn: getLastRounds,
  });

  const { me } = useAppStore();
  const { rows, socialBalls, updateHistory } = usePlinkoStore();

  useEffect(() => {
    usePlinkoStore.setState({ userHistory: plinkoData?.data });
  }, [plinkoData]);

  const handleLastRoundsInfo = (plinkoRounds: IRoundResponse[]) => {
    const newHistory = plinkoRounds.filter((round) =>
      round.isAnon
        ? round.userId !== generateSha256Hash(me?.id ?? "")
        : round.userId !== me?.id,
    );

    const placeholders: IRoundResponse[] = new Array(10 - newHistory.length)
      .fill(null)
      .map(() => ({
        amount: 1,
        avatar: "/assets/img/avatars/anonymous.jpg",
        isAnon: false,
        multiplier: 1,
        position: 0,
        rowCount: 0,
        userId: Math.random().toString(),
        displayName: "Anonymous",
      }));

    const filledEntries = [...newHistory, ...placeholders];

    usePlinkoStore.setState({ history: filledEntries });
  };

  const handleEndRound = (plinkoRound: IRoundResponse) => {
    if (
      plinkoRound.isAnon
        ? plinkoRound.userId !== generateSha256Hash(me?.id ?? "")
        : plinkoRound.userId !== me?.id
    ) {
      if (socialBalls && rows === plinkoRound.rowCount) {
        usePlinkoStore.setState({ socialBallRound: plinkoRound });
      } else {
        updateHistory(plinkoRound);
      }
    }
  };

  useSocket({
    event: "game:plinko:endRound",
    handler: handleEndRound,
  });

  useSocket({
    event: "game:plinko:lastRoundsInfo",
    handler: handleLastRoundsInfo,
  });

  useSocket({
    emit: "game:plinko:getLastRoundsInfo",
  });

  return (
    <div className="flex w-full items-center justify-center gap-4">
      <Game />
    </div>
  );
};

export default PlinkoClient;
