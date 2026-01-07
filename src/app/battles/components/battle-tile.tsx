"use client";

import { Trans } from "@lingui/react/macro";
import Link from "next/link";
import { memo, useMemo } from "react";

import Cases from "@/app/battles/[id]/components/cases";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useAppStore } from "@/features/app/store";
import { BattleStates, EBattlePlayerMode } from "@/features/battles/constants";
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

const BattleInfo = memo(({ battle }: { battle: CaseBattleInterface }) => (
  <div className="flex w-full items-center justify-between md:justify-end md:gap-8">
    <div className="flex flex-col gap-1 md:items-center md:gap-2">
      <Label className="text-sm font-medium text-light-2">
        <Trans id="battle.component.cost">Battle Cost</Trans>
      </Label>
      <div className="relative flex items-center gap-1.5 md:gap-2">
        <Coin className="size-4" />
        {/* {battle.percentPaid < 1 ? "adsf" : "qwe"} */}
        <span
          className={cn(
            "font-bold text-white",
            battle.isFunded
              ? "text-green-1"
              : battle.percentPaid < 1 && "text-green-1",
          )}
        >
          {commafy(
            battle.joinCost *
              (1 - (battle.isFunded ? battle.percentFunded : 0)),
          )}
        </span>
        {battle.isFunded || battle.percentPaid < 1 ? (
          <div className="absolute top-4 size-full text-center text-xs font-bold text-light-4 line-through">
            {commafy(battle.joinCost / battle.percentPaid)}
          </div>
        ) : null}
      </div>
    </div>

    <Link href={`/battles/${battle.id}`} className="w-24 md:w-auto">
      <Button
        className="w-full md:w-28"
        variant={
          battle.state === BattleStates.FINISHED
            ? "secondary"
            : battle.battleMode === "GROUP"
              ? "green"
              : battle.userMode === "TWO_V_TWO" ||
                  battle.userMode === "THREE_V_THREE"
                ? "red"
                : "default"
        }
      >
        {battle.state === BattleStates.FINISHED ? (
          <Trans id="battle.finished.view">View Battle</Trans>
        ) : battle.state === BattleStates.PREPARING ? (
          <Trans id="battle.preparing.join">Join Battle</Trans>
        ) : (
          <Trans id="battle.view">View Battle</Trans>
        )}
      </Button>
    </Link>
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

const GradientColorsForBattleMode = {
  NORMAL: ["#2B2822", "#191B22"],
  GROUP: ["#1E2E19", "#191B22"],
  TEAM: ["#2E1919", "#191B22"],
  CURSED: ["#261930", "#191B22"],
  TERMINAL: ["#2E1919", "#191B22"],
};

const WinLossIndicator = memo(({ isWinner }: { isWinner: boolean }) => (
  <div
    className={cn(
      "flex items-center justify-center rounded-lg w-full p-2 md:p-0",
      isWinner
        ? "bg-green-4 border border-green-3"
        : "bg-red-4 border border-red-3",
    )}
  >
    <div className="flex w-8 items-center justify-center">
      {isWinner ? (
        <Trophy className="size-4 text-green-400" />
      ) : (
        <Loss className="size-4 text-red-400" />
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
      case EBattlePlayerMode.ONE_V_ONE_V_ONE:
        return 3;
      case EBattlePlayerMode.ONE_V_ONE:
        return 2;
      case EBattlePlayerMode.TWO_V_TWO:
      case EBattlePlayerMode.ONE_V_ONE_V_ONE_V_ONE:
        return 4;
      case EBattlePlayerMode.THREE_V_THREE:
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

  const [gradientStart, gradientEnd] = GradientColorsForBattleMode[
    mode as keyof typeof GradientColorsForBattleMode
  ] || ["#2B2822", "#191B22"];

  const siteTheme = process.env.NEXT_PUBLIC_SITE_THEME;

  const tileStyle = isHistory
    ? {
        background: siteTheme === "siteA" ? "#191B22" : "#1B1F25B2",
        boxShadow: "inset 0px 0px 0px 1px #202430",
      }
    : {
        background:
          siteTheme === "siteA"
            ? `linear-gradient(90deg, ${gradientStart} 0%, ${gradientEnd} 19.88%)`
            : "#1B1F25B2",
        boxShadow: "inset 0px 0px 0px 1px #202430",
        borderLeft: `2px solid ${borderColor}`,
      };

  const isWinner = useMemo(() => {
    if (!battle.winners || !me) return false;
    return battle?.winners?.winningTeamUsers?.includes(me.id || "");
  }, [battle.winners, me]);

  return (
    <div className="flex flex-col gap-2">
      <div className="flex h-full flex-row gap-2">
        {isHistory && (
          <div className="hidden md:flex">
            <WinLossIndicator isWinner={isWinner} />
          </div>
        )}

        <div
          className={cn(
            "relative flex flex-col md:flex-row w-full items-start md:items-center justify-between rounded-lg",
            "md:px-6 px-4 py-4 md:py-0 gap-4 md:gap-8 md:h-32",
          )}
          style={tileStyle}
        >
          <div className="w-full shrink-0 md:w-80">
            <BattleUsers
              battle={battle}
              users={users}
              newSlots={newSlots}
              isHistory={isHistory}
            />
          </div>
          <div
            className={cn(
              "flex h-[96px] w-full items-start justify-start overflow-hidden rounded-lg border border-dark-1 bg-dark-4",
              siteTheme === "siteB" && "bg-[#20252BB2] border-light-1/10"
            )}
          >
            <Cases
              flatCases={flatCases}
              currentRound={currentRound - 1}
              battle={battle}
              isHistory={isHistory}
              isTile
            />
          </div>

          <div className="w-full shrink-0 md:w-56">
            <BattleInfo battle={battle} />
          </div>
        </div>
      </div>

      {isHistory && (
        <div className="flex justify-center md:hidden">
          <WinLossIndicator isWinner={isWinner} />
        </div>
      )}
    </div>
  );
};

export default memo(BattleTile);
