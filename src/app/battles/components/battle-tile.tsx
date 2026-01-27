"use client";

import { Trans } from "@lingui/react/macro";
import Link from "next/link";
import { memo, useMemo } from "react";

import Cases from "@/app/battles/[id]/components/cases";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useAppStore } from "@/features/app/store";
import { BattlePlayerMode, BattleStates } from "@/features/battles/constants";
import type {
  CaseBattleInterface,
  CaseWithSkinsInterface,
} from "@/features/battles/types";
import Coin from "@/icons/coin.svg";
import Loss from "@/icons/loss.svg";
import Sports from "@/icons/sports.svg";
import Trophy from "@/icons/trophy.svg";
import { cn } from "@/lib/utils";
import { commafy } from "@/utils/commafy";

import { getBattleMode } from "../utils/get-battle-mode";
import BattleUsers from "./battle-users";

const BattleInfo = memo(({ battle }: { battle: CaseBattleInterface }) => (
  <div className="flex w-full items-center justify-between md:justify-end md:gap-8">
    <div className="flex md:flex-col md:items-center gap-2">
      <Label className="text-sm font-medium text-light-3">
        <Trans id="battle.component.cost">Battle Cost</Trans>
      </Label>

      <span className="inline-flex items-center gap-2 text-sm font-medium text-white">
        <Sports className="size-3.5" />
        {commafy(
          battle.joinCost * (1 - (battle.isFunded ? battle.percentFunded : 0)),
        )}
      </span>
    </div>

    <Button
      href={`/battles/${battle.id}`}
      variant={battle.state === BattleStates.FINISHED ? "secondary" : "default"}
    >
      {battle.state === BattleStates.FINISHED ? (
        <Trans id="battle.finished.view">View Battle</Trans>
      ) : (
        <Trans id="battle.open">Open Battle</Trans>
      )}
    </Button>
  </div>
));

BattleInfo.displayName = "BattleInfo";

const BorderColorsForBattleMode = {
  NORMAL: "#FFC91A",
  GROUP: "#71E42A",
  TEAM: "#FF4D4D",
  CURSED: "#9C7BFF",
  TERMINAL: "#FF4D4D",
};

const WinLossIndicator = memo(({ isWinner }: { isWinner: boolean }) => (
  <div
    className={cn(
      "flex items-center justify-center rounded-lg w-full p-2 md:p-0",
      isWinner ? "bg-green-4" : "bg-red-4",
    )}
  >
    <div className="flex w-8 items-center justify-center">
      {isWinner ? (
        <Trophy className="size-3.5 text-green-2" />
      ) : (
        <Loss className="size-3.5 text-red-2" />
      )}
    </div>
  </div>
));

WinLossIndicator.displayName = "WinLossIndicator";

const BattleTile = ({
  battle,
  isHistory,
}: {
  battle: CaseBattleInterface;
  isHistory?: boolean;
}) => {
  const users = battle.users?.flat() ?? [];
  const { me } = useAppStore();

  const newSlots = useMemo(() => {
    switch (battle.userMode) {
      case BattlePlayerMode.ONE_V_ONE_V_ONE:
        return 3;
      case BattlePlayerMode.ONE_V_ONE:
        return 2;
      case BattlePlayerMode.TWO_V_TWO:
      case BattlePlayerMode.ONE_V_ONE_V_ONE_V_ONE:
        return 4;
      case BattlePlayerMode.THREE_V_THREE:
        return 6;
      default:
        return 2;
    }
  }, [battle.userMode]);

  const currentRound = useMemo(() => {
    if (!battle || !battle.users || !battle.activeRound) return 0;
    return battle.activeRound - 1;
  }, [battle]);

  const flatCases = useMemo(() => {
    return battle.cases.reduce<CaseWithSkinsInterface[]>((acc, caseItem) => {
      return acc.concat(Array(caseItem.amount || 1).fill(caseItem));
    }, []);
  }, [battle.cases]);

  const mode = getBattleMode(battle);

  const borderColor =
    BorderColorsForBattleMode[mode as keyof typeof BorderColorsForBattleMode] ||
    "#FFC91A";

  const siteTheme = process.env.NEXT_PUBLIC_SITE_THEME;

  const tileStyle = isHistory
    ? {}
    : {
        borderLeft: `4px solid ${borderColor}`,
      };

  const isWinner = useMemo(() => {
    if (!battle.winners || !me) return false;
    return battle?.winners?.winningTeamUsers?.includes(me.id || "");
  }, [battle.winners, me]);

  return (
    <div className="flex h-full flex-row gap-2">
      {isHistory && (
        <div className="hidden md:flex">
          <WinLossIndicator isWinner={isWinner} />
        </div>
      )}

      <div
        className={cn(
          "relative flex flex-col md:flex-row w-full max-md:items-center md:items-center justify-between rounded-lg bg-dark-1",
          "md:px-6 px-4 py-4 md:py-0 gap-4 md:gap-8",
          isHistory && "bg-dark-2",
        )}
        style={tileStyle}
      >
        <div className="max-md:w-full shrink-0 w-52">
          <BattleUsers
            battle={battle}
            users={users}
            newSlots={newSlots}
            isHistory={isHistory}
          />
        </div>
        <div
          className={cn(
            "relative flex w-[662px] md:min-w-[662px] max-md:w-[286px] z-[9999] items-start max-md:items-center justify-start overflow-hidden rounded-xl bg-dark-4 p-1 my-1",
            siteTheme === "siteB" && "bg-[#20252BB2] border-light-1/10",
          )}
        >
          {battle.state === BattleStates.FINISHED ||
            (currentRound > 0 && (
              <div className="bg-[#303942] absolute right-1.5 top-1 p-1 px-2 rounded-lg text-xs font-semibold text-light-3 z-50">
                <p>
                  {currentRound}/{flatCases.length}
                </p>
              </div>
            ))}
          <Cases
            flatCases={flatCases}
            currentRound={currentRound - 1}
            battle={battle}
            isHistory={isHistory}
            isTile
          />
        </div>

        <div className="shrink-0 max-md:w-full">
          <BattleInfo battle={battle} />
        </div>
      </div>
    </div>
  );
};

export default memo(BattleTile);
