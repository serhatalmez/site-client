"use client";

import { useEffect, useState } from "react";

import type { CaseBattleInterface } from "@/features/battles/types";

import BattleTile from "./battle-tile";
import DebugContainer from "../../../components/debug-container";
import {
  BattleMode,
  BattlePlayerMode,
  BattleStates,
} from "@/features/battles/constants";

interface BattlesListProps {
  battles: CaseBattleInterface[];
  isHistory?: boolean;
}

export function BattlesList({ battles, isHistory }: BattlesListProps) {
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulatedBattles, setSimulatedBattles] =
    useState<CaseBattleInterface[]>(battles);
  const [updateCount, setUpdateCount] = useState(0);

  // Simulate real-time data updates
  useEffect(() => {
    if (!isSimulating) {
      setSimulatedBattles(battles);
      return;
    }

    const interval = setInterval(() => {
      const random = Math.random();

      if (random < 0.3) {
        // Add a new battle
        const newBattle: CaseBattleInterface = {
          id: `sim-${Date.now()}`,
          state: BattleStates.PREPARING,
          winners: null,
          isTie: null,
          postGameTeamIndexes: null,
          postGameTicketValue: null,
          userRanges: null,
          winningTeam: null,
          activeRound: null,
          serverSeed: "",
          users: [],
          cases: [],
          createdBy: "simulated-user",
          gameId: 0,
          userMode: BattlePlayerMode.ONE_V_ONE_V_ONE,
          battleMode: BattleMode.CRAZY,
          joinCost: 0,
          isCrazy: true,
          isGoldenSpin: true,
          eosBlockId: 0,
          isFastSpin: false,
          isPrivate: false,
          createdAt: new Date().toISOString(),
          updatedAt: new Date(),
          percentFunded: 0,
          percentPaid: 0,
          isFunded: false,
          publicSeed: "",
        };
        setSimulatedBattles((prev) => [newBattle, ...prev]);
      } else if (random < 0.6 && simulatedBattles.length > 0) {
        // Update an existing battle
        setSimulatedBattles((prev) => {
          const index = Math.floor(Math.random() * prev.length);
          const battleToUpdate = prev[index];
          const updatedBattle = {
            ...battleToUpdate,
            state:
              battleToUpdate.state === BattleStates.PREPARING
                ? BattleStates.PLAYING
                : BattleStates.FINISHED,
          };
          const newBattles = [...prev];
          newBattles[index] = updatedBattle;
          return newBattles;
        });
      } else if (simulatedBattles.length > 0) {
        // Remove a battle
        setSimulatedBattles((prev) => {
          const index = Math.floor(Math.random() * prev.length);
          const newBattles = [...prev];
          newBattles.splice(index, 1);
          return newBattles;
        });
      }
    }, 2000); // Update every 2 seconds

    return () => clearInterval(interval);
  }, [isSimulating, battles]);

  const debugData = {
    totalBattles: simulatedBattles.length,
    isHistory: isHistory || false,
    isSimulating,
    updateCount,
    lastUpdate: new Date().toLocaleTimeString(),
    battlesStatus: simulatedBattles.reduce(
      (acc, battle) => {
        acc[battle.state] = (acc[battle.state] || 0) + 1;
        return acc;
      },
      {} as Record<string, number>,
    ),
  };

  return (
    <>
      <DebugContainer
        title="Battles List Debug"
        draggable
        resizable
        data={debugData}
        toggles={[
          {
            label: "Simulate Real-time Updates",
            checked: isSimulating,
            onChange: setIsSimulating,
          },
        ]}
        buttons={[
          {
            label: "Refresh Data",
            onClick: () => {
              setSimulatedBattles([...battles]);
              setUpdateCount(0);
            },
            variant: "secondary",
          },
          {
            label: "Force Update",
            onClick: () => setUpdateCount((prev) => prev + 1),
            variant: "primary",
            disabled: !isSimulating,
          },
        ]}
      />

      <div className="flex w-full flex-col gap-3">
        {simulatedBattles.map((battle, index) => (
          <div key={`battle-${battle.id}-${index}-${updateCount}`}>
            <BattleTile battle={battle} isHistory={isHistory} />
          </div>
        ))}
      </div>
    </>
  );
}
