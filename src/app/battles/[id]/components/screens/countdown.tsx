import { Trans } from "@lingui/react/macro";
import React, { useEffect, useState } from "react";

import { SOUND_KEYS } from "@/features/app/constants/sounds";
import { soundManager } from "@/features/sound/sound-manager";
import Eos from "@/icons/eos.svg";
import { cn } from "@/lib/utils";

interface CountDownProps {
  eosBlockId?: number | null;
  publicSeed?: string | null;
  countFrom: number;
}

function Countdown({ eosBlockId, publicSeed, countFrom = 3 }: CountDownProps) {
  const [count, setCount] = useState<number | null>(null); // null means uninitialized
  // const [soundPlayed, setSoundPlayed] = useState(false);

  useEffect(() => {
    if (publicSeed && count === null) {
      setCount(countFrom);
    }
  }, [publicSeed, count]);

  useEffect(() => {
    if (publicSeed) {
      const timer = setTimeout(() => {
        soundManager.play(SOUND_KEYS.NEW_COUNTDOWN);
      }, 75); // this delay is just because the sound clip starts instanty but component takes a few ms

      return () => clearTimeout(timer);
    }
  }, [publicSeed]);

  useEffect(() => {
    if (count !== null && count > 0) {
      const timer = setTimeout(() => {
        setCount(count - 1);
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, [count]);

  if (!eosBlockId) return null;

  return (
    <div
      className={cn(
        "flex items-center flex-col justify-center w-full h-full relative z-20 gap-4 animate-fade-in-up",
      )}
    >
      <div
        className={cn(
          "z-20 text-[56px] font-bold text-yellow-2 text-countdown-small-shadow  font-bungee",
        )}
      >
        {count}
      </div>
      <div
        className={cn(
          (count || 0) % 2 === 1 ? "rotate-12" : "-rotate-12",
          "mask-down absolute text-[268px] font-bold text-yellow-2 opacity-5 text-countdown-big-shadow !font-bungee",
        )}
        key={count + "countdown"}
      >
        {count}
      </div>

      <div className="flex flex-col gap-2">
        <div className="relative flex w-full flex-row items-center justify-center gap-2 text-xs font-medium text-light-3">
          <Eos className="size-[18px] " />{" "}
          <Trans id="battles.waiting_for_eos">Waiting for EOS Block</Trans>
        </div>
        <div className="relative flex w-full flex-col items-center text-xs font-bold text-white">
          {"#" + eosBlockId}
        </div>
      </div>
    </div>
  );
}

export default Countdown;
