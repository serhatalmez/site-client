"use client";

import { useEffect, useState } from "react";

import Drops from "@/app/battles/[id]/components/item-cards/drops";
import {
  type BattleStates,
  EBattlePlayerMode,
} from "@/features/battles/constants";
import type {
  CaseBattleInterface,
  CaseSkinInterface,
  DetailedBattleUserInterface,
} from "@/features/battles/types";

const ITEM_HEIGHT = 202;

import type { APIResponse } from "@/types/api";

function VirtualUserGrid({
  usersWithSlots,
  filledDrops,
  currentBattleState,
  totalRounds,
  lastRoundId,
  gridColumnsStyleRef,
  initialData,
}: {
  usersWithSlots: DetailedBattleUserInterface[];
  filledDrops: CaseSkinInterface[][] | null;
  currentBattleState: BattleStates;
  totalRounds: number;
  lastRoundId: number;
  gridColumnsStyleRef: React.MutableRefObject<string>;
  initialData: APIResponse<CaseBattleInterface>;
}) {
  const [windowSize, setWindowSize] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => {
      setWindowSize(window.innerWidth);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Map screen size to grid columns based on window width
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const columns = {
    [EBattlePlayerMode.ONE_V_ONE]:
      windowSize >= 1024 ? "md:grid-cols-2 grid-cols-2" : "grid-cols-1",
    [EBattlePlayerMode.ONE_V_ONE_V_ONE]:
      windowSize >= 1024 ? "md:grid-cols-3 grid-cols-3" : "grid-cols-1",
    [EBattlePlayerMode.TWO_V_TWO]:
      windowSize >= 1024 ? "md:grid-cols-4 grid-cols-4" : "grid-cols-1",
    [EBattlePlayerMode.ONE_V_ONE_V_ONE_V_ONE]:
      windowSize >= 1024 ? "md:grid-cols-4 grid-cols-4" : "grid-cols-1",
  };

  useEffect(() => {
    gridColumnsStyleRef.current =
      columns[initialData.data.userMode || EBattlePlayerMode.ONE_V_ONE];
  }, [windowSize, initialData, columns, gridColumnsStyleRef]);

  const totalCount = usersWithSlots.length;

  const itemsPerRow = windowSize >= 1024 ? 2 : 1;
  const rowCount = Math.ceil(totalCount / itemsPerRow);

  const startRow = 0;
  const endRow = rowCount;

  const startIndex = startRow * itemsPerRow;
  const endIndex = Math.min(totalCount, (endRow + 1) * itemsPerRow);

  const visibleUsers = usersWithSlots.slice(startIndex, endIndex);

  return (
    <div className="w-full" style={{ height: 500, overflowY: "auto" }}>
      <div
        className={`grid gap-1 px-1.5 md:gap-3 ${gridColumnsStyleRef.current}`}
        style={{
          height: rowCount * ITEM_HEIGHT,
        }}
      >
        {Array.from({ length: startIndex }).map((_, i) => (
          <div key={`spacer-${i}`} style={{ height: ITEM_HEIGHT }} />
        ))}

        {visibleUsers.map((user) => (
          <div
            key={`player-${user.seat}-${user.id}`}
            style={{ height: ITEM_HEIGHT }}
          >
            <Drops
              drops={filledDrops?.[user.seat] ?? null}
              currentBattleState={currentBattleState}
              totalRounds={totalRounds}
              lastRoundId={lastRoundId}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default VirtualUserGrid;
