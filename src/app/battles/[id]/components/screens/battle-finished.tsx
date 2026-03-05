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
import Replay from "@/icons/refresh.svg";

import { CoinDisplayer } from "@/components/coin-displayer";
import { cn } from "@/lib/utils";
import DisplayUser from "@/components/display-user";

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

  const winnerUsers = battle.users.filter((user) =>
    battle.winners?.winningTeamUsers.includes(user.id),
  );

  return (
    <div
      className={`absolute z-20 flex size-full flex-col items-center justify-center gap-4  bg-[#162722]`}
    >
      <div className="absolute inset-0 bg-radial from-green-1/60 to-green-1/30 rounded-full size-96 blur-2xl top-48 -translate-x-1/2 left-1/2 via-transparent" />
      <div className="flex animate-fade-in-up flex-col items-center gap-5 opacity-0">
        <div className="text-xs font-semibold text-light-3">
          <Trans id="battle.finished.winners">WINNERS</Trans>
        </div>

        {battle.winners && (
          <div
            className={cn(
              "z-100 flex items-center gap-8 text-sm font-semibold text-white",
              winnerUsers.length > 2 && "flex-wrap justify-center",
              "flex-wrap justify-center",
            )}
          >
            {winnerUsers.map((user, index) => (
              <DisplayUser
                key={user.id}
                user={user}
                type="vertical"
                className="flex items-center gap-2"
              />
            ))}
          </div>
        )}
      </div>

      <Button onClick={createSameBattle} variant="green">
        <Trans id="battle.finished.recreate">Recreate Battle for</Trans>

        <CoinDisplayer
          amount={
            battle.joinCost * (1 - (battle.isFunded ? battle.percentFunded : 0))
          }
          className="ml-1 text-black"
        />
      </Button>
      <Button onClick={handleReplayBattle} variant="link">
        <Replay className="size-4" />
        <Trans id="battle.finished.replay_battle">Replay Battle</Trans>
      </Button>
      <div
        className={
          "absolute -top-104 size-144 rounded-full from-green-1/60 to-transparent bg-radient-circle-c"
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
