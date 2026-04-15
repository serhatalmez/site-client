"use client";

import { useRouter } from "next/navigation";
import React from "react";

import { BattlePlayerMode } from "@/features/battles/constants";
import type { EmbeddedBattleSummary } from "@/features/chat/types";
import Versus from "@/icons/battles.svg";
import Cases from "@/icons/cases.svg";
import User from "@/icons/user.svg";
import { ChevronRight } from "lucide-react";
import { CoinDisplayer } from "../coin-displayer";
import { Badge } from "../ui/badge";
interface ChatEmbeddedBattleProps {
  url: string;
  summary: EmbeddedBattleSummary;
}

const BattlePlayerModsToArray: Record<BattlePlayerMode, string> = {
  [BattlePlayerMode.ONE_V_ONE]: "PLY_VS_PLY",
  [BattlePlayerMode.ONE_V_ONE_V_ONE]: "PLY_VS_PLY_VS_PLY",
  [BattlePlayerMode.ONE_V_ONE_V_ONE_V_ONE]: "PLY_VS_PLY_VS_PLY_VS_PLY",
  [BattlePlayerMode.TWO_V_TWO]: "PLY_PLY_VS_PLY_PLY",
  [BattlePlayerMode.THREE_V_THREE]: "PLY_PLY_PLY_VS_PLY_PLY_PLY",
};

export const ChatEmbeddedBattle: React.FC<ChatEmbeddedBattleProps> = ({
  summary,
  url,
}) => {
  const mode = summary.gameMode;
  const joinCost = summary.joinCost ?? 0;
  const router = useRouter();

  return (
    <div
      className="flex w-full cursor-pointer flex-col px-2 pt-3 pb-3 mt-2 gap-2 bg-dark-1 rounded-xl"
      onClick={(e) => {
        e.stopPropagation();
        router.push(url);
      }}
    >
      <div className="flex items-center justify-between h-6">
        <div className="flex items-center gap-2 text-light-4 bg-light-5 p-2 rounded-xl">
          {BattlePlayerModsToArray[summary.userMode]
            .split("_VS_")
            .map((team, teamIndex, teams) => {
              const players = team.split("_");
              const teamEl =
                players.length > 1 ? (
                  <div key={`team-${teamIndex}`} className="flex items-center">
                    {players.map((_, i) => (
                      <User key={i} />
                    ))}
                  </div>
                ) : (
                  <User key={`team-${teamIndex}`} />
                );

              return (
                <React.Fragment key={teamIndex}>
                  {teamEl}
                  {teamIndex < teams.length - 1 && (
                    <Versus className="text-light-3" />
                  )}
                </React.Fragment>
              );
            })}
        </div>
        <Badge variant={"purple"} size={"sm"} className="h-full py-3.5">
          <Cases className="mr-1" />
          {summary.casesCount}
        </Badge>
      </div>
      <div className="flex items-center justify-between mt-2 px-1">
        <div className="flex items-center gap-2">
          <CoinDisplayer amount={joinCost} size={"md"} />
          <p className="font-semibold text-[10px] text-light-4">Battle Cost</p>
        </div>
        <ChevronRight className="text-light-3" />
      </div>
    </div>
  );
};
