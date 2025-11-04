import { Trans } from "@lingui/react/macro";
import { useRouter } from "next/navigation";
import React, { useEffect } from "react";

import AnimatedNumber from "@/components/animated-number";
import { Button } from "@/components/ui/button";
import { SOUND_KEYS } from "@/features/app/constants/sounds";
import { BattleStates } from "@/features/battles/constants";
import { useBattlesStore } from "@/features/battles/store";
import type { CaseBattleInterface } from "@/features/battles/types";
import { soundManager } from "@/features/sound/sound-manager";
import Cases from "@/icons/cases.svg";
import Coin from "@/icons/coin.svg";
import Refresh from "@/icons/refresh.svg";

import Winners from "./winners";

function BattleFinished({
  battle,
  currentState,
  handleReplayBattle,
}: {
  battle: CaseBattleInterface;
  currentState: BattleStates;
  handleReplayBattle: () => void;
}) {
  const router = useRouter();
  const hasPlayedRef = React.useRef(false);

  const containerRef = React.useRef<HTMLDivElement>(null);

  const createSameBattle = () => {
    if (!battle) return;

    useBattlesStore.setState({
      selectedCases: battle.cases || [],
      selectedVersus: battle.userMode,
      selectedMode: battle.battleMode,
      isGoldenSpin: battle.isGoldenSpin,
      isFastSpin: battle.isFastSpin,
      isPrivate: battle.isPrivate,
      isCrazy: battle.isCrazy,
      isFunded: battle.isFunded,
      discountPercentage: battle.percentPaid ? 1 - battle.percentPaid : 0,
      fundedPercentage: battle.fundedPercentage || 0,
      isDiscounted: battle.percentPaid !== 1,
    });

    router.push(`/battles/create`);
  };

  useEffect(() => {
    if (!hasPlayedRef.current && currentState === BattleStates.FINISHED) {
      soundManager.play(SOUND_KEYS.WIN);
      hasPlayedRef.current = true;
    }

    return () => {
      hasPlayedRef.current = false;
    };
  }, [currentState]);

  const amountWonPerUser = battle.winners?.amountPerUser || 0;
  const amountOfUsers = battle.winners?.winningTeamUsers?.length || 1;

  if (currentState !== BattleStates.FINISHED) return null;

  return (
    <div
      ref={containerRef}
      className={`pointer-events-auto absolute z-20 flex  size-full select-none flex-col items-center justify-center gap-4 overflow-hidden`}
    >
      <div className="flex animate-fade-in-up flex-col items-center gap-4 opacity-0">
        <div className="text-xs font-semibold text-yellow-2">
          <Trans id="battle.finished.winners">WINNERS</Trans>
        </div>

        {battle.winners && (
          <Winners users={battle.users} winners={battle.winners} />
        )}
      </div>

      <div className="flex animate-fade-in-up items-center gap-2  opacity-0 delay-150">
        <Coin className="z-[999] size-12" />
        <AnimatedNumber
          animate
          className="text-5xl font-bold leading-none text-green-1"
          value={amountWonPerUser * amountOfUsers}
          duration={2000}
        />
      </div>
      <Button
        size="hug-sm"
        onClick={createSameBattle}
        className="animate-fade-in-up opacity-0 delay-300"
      >
        <Cases />
        <Trans id="battle.finished.recreate">Recreate Battle</Trans>
      </Button>
      <Button
        size="hug-sm"
        onClick={handleReplayBattle}
        className="animate-fade-in-up opacity-0 delay-300"
        sound={SOUND_KEYS.BATTLE_BUTTON_CLICK}
      >
        <Refresh />
        <Trans id="battle.finished.replay">Replay</Trans>
      </Button>
      <div className="absolute -z-10 size-[160px] animate-fade-in rounded-full bg-green-1/60 blur-[80px]" />
    </div>
  );
}

export default BattleFinished;
