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
import Trophy from "@/icons/trophy.svg";
import { cn } from "@/lib/utils";
import { commafy } from "@/utils/commafy";

import { getBattleMode } from "../utils/get-battle-mode";
import BattleUsers from "./battle-users";
import { CoinDisplayer } from "@/components/coin-displayer";

const BattleInfo = memo(({ battle }: { battle: CaseBattleInterface }) => (
  <div className="flex w-full items-center justify-between md:justify-end md:gap-8">
    <div className="flex items-center max-md:gap-2 md:flex-col">
      <CoinDisplayer
        size={"lg"}
        amount={
          battle.joinCost * (1 - (battle.isFunded ? battle.percentFunded : 0))
        }
      />
      <Label className="text-sm font-semibold text-light-3">
        <Trans id="battle.component.cost">Battle Cost</Trans>
      </Label>
    </div>

    <Button
      href={`/battles/${battle.id}`}
      className="shrink-0 md:w-32"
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

const WinLossIndicator = memo(({ isWinner }: { isWinner: boolean }) => (
  <div
    className={cn(
      "flex items-center justify-center max-md:w-full max-md:rounded-b-lg md:rounded-l-lg p-2 md:p-0",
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
  style,
  className,
}: {
  battle: CaseBattleInterface;
  isHistory?: boolean;
  style?: React.CSSProperties;
  className?: string;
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

  const isWinner = useMemo(() => {
    if (!battle.winners || !me) return false;
    return battle?.winners?.winningTeamUsers?.includes(me.id || "");
  }, [battle.winners, me]);

  return (
    <div
      style={style}
      className={cn(
        className,
        "flex size-full min-w-0 max-md:flex-col-reverse flex-row",
      )}
    >
      {isHistory && <WinLossIndicator isWinner={isWinner} />}

      <div
        className={cn(
          "relative flex flex-col md:flex-row w-full min-w-0 max-md:items-center md:items-center justify-between rounded-lg",
          "md:px-6 px-4 py-4 md:py-2 gap-4 md:gap-8",
          isHistory && "max-md:rounded-b-none md:rounded-l-none",
          isHistory || battle.state === BattleStates.FINISHED
            ? "bg-dark-1/50"
            : "bg-dark-1",
        )}
      >
        <div className="w-52 shrink-0 max-md:w-full">
          <BattleUsers
            battle={battle}
            users={users}
            newSlots={newSlots}
            isHistory={isHistory}
          />
        </div>
        <div className="relative z-20 flex size-full min-w-0 items-start justify-start overflow-hidden rounded-xl bg-dark-4 max-md:items-center">
          <Cases
            flatCases={flatCases}
            currentRound={currentRound}
            battle={battle}
            isHistory={isHistory}
            isTile
          />
        </div>

        <div className="w-60 shrink-0 max-md:w-full">
          <BattleInfo battle={battle} />
        </div>
      </div>
    </div>
  );
};

export default memo(BattleTile);
