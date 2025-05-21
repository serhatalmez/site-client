import React, { useEffect, useState } from "react";

import { SOUND_KEYS } from "@/constants/sounds";
import { BattleStates } from "@/features/battles/constants";
import { soundManager } from "@/features/sound/sound-manager";
import Eos from "@/icons/eos.svg";
import { cn } from "@/lib/utils";

interface CountDownProps {
  eosBlockId: number | undefined;
  publicSeed: string | undefined;
  countFrom: number;
  currentBattleState: BattleStates;
}

function Countdown({
  eosBlockId,
  publicSeed,
  countFrom = 3,
  currentBattleState,
}: CountDownProps) {
  const [count, setCount] = useState<number | null>(null); // null means uninitialized
  // const [soundPlayed, setSoundPlayed] = useState(false);

  useEffect(() => {
    if (publicSeed && count === null && currentBattleState !== "FINISHED") {
      setCount(countFrom);
    }
  }, [publicSeed, count, currentBattleState]);

  useEffect(() => {
    if (publicSeed && currentBattleState !== "FINISHED") {
      const timer = setTimeout(() => {
        // console.log('Playing countdown sound');
        soundManager.play(SOUND_KEYS.NEW_COUNTDOWN);
      }, 75); // this delay is just because the sound clip starts instanty but component takes a few ms
      return () => clearTimeout(timer);
    }
  }, [currentBattleState, publicSeed]);

  useEffect(() => {
    if (count !== null && count > 0) {
      const timer = setTimeout(() => {
        setCount(count - 1);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [count]);

  if (
    count === null ||
    !eosBlockId ||
    count <= 0 ||
    currentBattleState === BattleStates.FINISHED
  )
    return null;
  return (
    <div
      className={cn(
        "flex items-center flex-col justify-center w-full h-full relative z-20 gap-2",
      )}
    >
      <div
        className={cn(
          "z-20 text-[56px] font-bold text-yellow-2 text-countdown-small-shadow",
        )}
      >
        {count}
      </div>
      <div
        className={cn(
          count % 2 === 1 ? "rotate-12" : "-rotate-12",
          "mask-down absolute text-[268px] font-bold text-yellow-2 opacity-5 text-countdown-big-shadow",
        )}
        key={count + "countdown"}
      >
        {count}
      </div>

      <div className="relative flex w-full flex-row items-center justify-center gap-2 text-xs font-medium">
        <Eos className="size-[18px] text-light-3" /> Waiting for EOS Block
      </div>
      <div className="relative flex w-full flex-col items-center text-xs font-bold text-white">
        {"#" + eosBlockId}
      </div>
    </div>
  );
}

export default Countdown;
