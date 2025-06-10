import { useRouter } from "next/navigation";
import React, { useEffect } from "react";

import { Button } from "@/components/ui/button";
import { SOUND_KEYS } from "@/constants/sounds";
import { BattleStates } from "@/features/battles/constants";
import { useBattlesStore } from "@/features/battles/store";
import type { CaseBattleInterface } from "@/features/battles/types";
import { soundManager } from "@/features/sound/sound-manager";
import Cases from "@/icons/cases.svg";
import Coin from "@/icons/coin.svg";
import { commafy } from "@/utils/commafy";

import Winners from "./winners";

function BattleFinished({
  battle,
  currentBattleState,
  isInitialized,
}: {
  battle: CaseBattleInterface;
  currentBattleState: BattleStates;
  isInitialized: boolean;
}) {
  const router = useRouter();
  const hasPlayedRef = React.useRef(false);
  const [fadeClass, setFadeClass] = React.useState("");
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
    });

    router.push(`/battles/create`);
  };

  useEffect(() => {
    if (currentBattleState === BattleStates.FINISHED) {
      setFadeClass("opacity-100 transition-all duration-1500");
    }
  }, [currentBattleState]);

  useEffect(() => {
    if (!hasPlayedRef.current && currentBattleState === BattleStates.FINISHED) {
      soundManager.play(SOUND_KEYS.WIN);
      hasPlayedRef.current = true;
    }

    return () => {
      hasPlayedRef.current = false;
    };
  }, [currentBattleState]);

  const amountWonPerUser = battle.winners?.amountPerUser || 0;
  const amountOfUsers = battle.winners?.winningTeamUsers?.length || 1;

  if (currentBattleState !== BattleStates.FINISHED || !isInitialized)
    return null;

  return (
    <div
      ref={containerRef}
      className={`absolute flex w-full flex-col items-center justify-center gap-2 opacity-0 transition-all  ${fadeClass}`}
    >
      <div className="text-xs font-semibold text-yellow-2">WINNERS</div>
      <div className="  flex items-center gap-2 text-sm font-bold text-white">
        {battle.winners && (
          <Winners users={battle.users} winners={battle.winners} />
        )}
      </div>
      <div className=" mb-1 flex items-center gap-2 text-5xl font-bold text-green-1">
        {/* <img src="/icons/coin.webp" alt="coin" className="z-[999] size-9" /> */}
        <Coin className="z-[999] size-9" />
        {commafy(amountWonPerUser * amountOfUsers)}
      </div>
      <Button onClick={createSameBattle}>
        <Cases />
        Recreate Battle
      </Button>
      <div
        className="absolute z-0 size-[300px] rounded-full opacity-15"
        style={{
          background:
            "radial-gradient(circle, rgba(34,197,94,1) 0%, rgba(34,197,94,0) 70%)",
        }}
      />
      <div
        className="absolute z-0 size-[420px] rounded-full opacity-20"
        style={{
          background:
            "radial-gradient(circle, rgba(34,197,94,.8) 0%, rgba(34,197,94,0) 70%)",
        }}
      />
    </div>
  );
}

export default BattleFinished;
