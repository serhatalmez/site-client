import { Trans } from "@lingui/react/macro";
import React, { useMemo } from "react";

import { useDeviceSize } from "@/features/app/hooks/useMobile";
import { BattleStates } from "@/features/battles/constants";
import type {
  CaseBattleInterface,
  CaseWithSkinsInterface,
} from "@/features/battles/types";
import Rounds from "@/icons/rounds.svg";
import { cn } from "@/lib/utils";

import CaseItem from "./case-item";

export default function Cases({
  flatCases,
  currentRound,
  isTile = false,
}: {
  flatCases: CaseWithSkinsInterface[];
  currentRound: number;
  isHistory?: boolean;
  battle?: CaseBattleInterface;
  isTile: boolean;
}) {
  return (
    <div
      className={
        "relative flex size-full overflow-hidden truncate justify-start"
      }
    >
      <div
        className={cn(
          "flex left-0 flex-row items-center justify-start transition-all duration-300 ease-in-out truncate relative gap-1 shrink-0",
        )}
      >
        {flatCases.map((battleCase, index) => {
          return (
            <CaseItem
              key={index}
              index={index}
              battleCase={battleCase}
              currentRound={currentRound}
              isTile={isTile}
            />
          );
        })}
      </div>
    </div>
  );
}
