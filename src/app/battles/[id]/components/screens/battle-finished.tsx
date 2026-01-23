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
import Coin from "@/icons/coin.svg";
import Replay from "@/icons/refresh.svg";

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
      className={`absolute z-20 flex size-full bg-[#162722] flex-col items-center justify-center gap-4 overflow-hidden animate-in`}
    >
      <div className="flex animate-fade-in-up flex-col items-center gap-5 opacity-0">
        <div className="text-xs font-semibold text-light-3">
          <Trans id="battle.finished.winners">WINNERS</Trans>
        </div>

        {battle.winners && (
          <Winners users={battle.users} winners={battle.winners} />
        )}
      </div>

      <div className="flex items-center gap-2 mb-0.5">
        <Coin className="z-[999] size-8" />
        <AnimatedNumber
          animate
          className="text-4xl font-bold leading-none text-green-1"
          value={amountWonPerUser * amountOfUsers}
          duration={2000}
        />
      </div>
      <Button onClick={createSameBattle} variant="green">
        <Trans id="battle.finished.recreate">Recreate Battle for</Trans>

        <span className="inline-flex items-center gap-1">
          <Coin className="size-4" />
          <AnimatedNumber
            animate
            className="font-bold text-sm"
            value={battle.joinCost}
            duration={1000}
          />
        </span>
      </Button>
      <Button
        onClick={handleReplayBattle}
        variant="link"
        className="animate-fade-in-up opacity-0 delay-300"
      >
        <Replay className="size-4" />
        <Trans id="battle.finished.replay_battle">Replay Battle</Trans>
      </Button>
      <div
        className={
          "size-[36rem] bg-radient-circle-c to-transparent absolute rounded-full from-green-1/60 -top-[26rem]"
        }
        style={{
          WebkitMask:
            "radial-gradient(circle at 50% 50%, black -25%, transparent 60%)",
          mask: "radial-gradient(circle at 50% 50%, black -25%, transparent 60%)",
        }}
      />
    </div>
  );
}

export default BattleFinished;
