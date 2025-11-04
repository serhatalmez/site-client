"use client";

import { useCallback, useRef, useState } from "react";

import type { CaseBattleInterface } from "@/features/battles/types";

import { useDebug } from "./useDebug";

type RoundSocketPayload = {
  id: string;
  activeRound: number;
  drops: { userId: string; itemId: string }[];
  duration: number;
  // when true, this round is part of a local replay (no socket round:end)
  isReplay?: boolean;
};

type QueueItem =
  | { type: "round"; data: RoundSocketPayload }
  | { type: "post_game"; data: CaseBattleInterface };

export function useRoundQueue(params: {
  battle: CaseBattleInterface | null;
  setBattle: React.Dispatch<React.SetStateAction<CaseBattleInterface | null>>;
  onPostGame?: (updatedBattle: CaseBattleInterface) => void;
}) {
  const { battle, setBattle, onPostGame } = params;
  const { log } = useDebug(`ROUND-QUEUE`);

  const queueRef = useRef<QueueItem[]>([]);
  const processingRef = useRef<{
    round: number;
    pendingSeats: Set<number>;
    ended: boolean;
  } | null>(null);

  const [processingRound, setProcessingRound] = useState<number>(-1);

  const processNext = useCallback(() => {
    // Already processing
    if (processingRef.current) return;

    const next = queueRef.current.shift();
    if (!next) return;

    if (next.type === "round") {
      const rd = next.data;
      if (!battle) return;

      // Build set of seats we need to wait for in this round
      const usersById = new Map(battle.users.map((u) => [u.id, u]));
      const pendingSeats = new Set<number>();
      rd.drops.forEach((d) => {
        const u = usersById.get(d.userId);
        if (u) pendingSeats.add(u.seat);
      });

      processingRef.current = {
        round: rd.activeRound,
        pendingSeats,
        // For replay, there is no socket "round:end", so treat as ended immediately
        ended: rd.isReplay ? true : false,
      };
      setProcessingRound(rd.activeRound);
      log(`Processing round ${rd.activeRound}`);
      // Apply the round to the battle state (this is the only place we mutate for rounds)
      setBattle((prev) => ({
        ...prev!,
        spin: true,
        activeRound: rd.activeRound,
        duration: rd.duration,
        users: prev!.users.map((user) => ({
          ...user,
          drops: [
            ...user.drops,
            Number(rd.drops.find((drop) => drop.userId === user.id)?.itemId),
          ],
        })),
      }));
    } else if (next.type === "post_game") {
      const pg = next.data;
      // Post game should apply after all rounds completed
      processingRef.current = null;
      setProcessingRound(-1);

      // Allow caller to handle local flags like tie, then apply battle
      onPostGame?.(pg);

      setBattle((prev) => ({
        ...prev!,
        ...pg,
        spin: false,
        activeRound: -1,
      }));
      // Immediately try to process anything else (should be none)
      setTimeout(processNext, 0);
    }
  }, [battle, onPostGame, setBattle]);

  const enqueueRound = useCallback(
    (data: RoundSocketPayload) => {
      queueRef.current.push({ type: "round", data });
      log(`Enqueued round ${data.activeRound} (isReplay: ${data.isReplay})`);
      // Try to kick processing
      setTimeout(processNext, 0);
    },
    [processNext],
  );

  const enqueuePostGame = useCallback(
    (data: CaseBattleInterface) => {
      queueRef.current.push({ type: "post_game", data });
      setTimeout(processNext, 0);
    },
    [processNext],
  );

  const tryCompleteRound = useCallback(() => {
    const proc = processingRef.current;
    if (!proc) return;
    if (proc.pendingSeats.size === 0 && proc.ended) {
      setBattle((prev) => ({ ...prev!, spin: false }));
      processingRef.current = null;
      setProcessingRound(-1);
      setTimeout(processNext, 0);
    }
  }, [processNext, setBattle]);

  const onSpinnerFinish = useCallback(
    (seat: number) => {
      const proc = processingRef.current;
      if (!proc) return;

      if (proc.pendingSeats.has(seat)) {
        proc.pendingSeats.delete(seat);
      }

      // Only complete when both conditions are met: all spinners finished AND server round:end received
      tryCompleteRound();
    },
    [tryCompleteRound],
  );

  const onRoundEnd = useCallback(
    (round?: number) => {
      const proc = processingRef.current;
      if (!proc) return;
      if (typeof round === "number" && proc.round !== round) return;
      proc.ended = true;
      // Only complete when both conditions are met
      tryCompleteRound();
    },
    [tryCompleteRound],
  );

  return {
    enqueueRound,
    enqueuePostGame,
    onSpinnerFinish,
    onRoundEnd,
    processingRound,
  } as const;
}
