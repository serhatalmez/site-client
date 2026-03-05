import { Trans } from "@lingui/react/macro";
import React, { useEffect, useState } from "react";

import { SOUND_KEYS } from "@/features/app/constants/sounds";
import { soundManager } from "@/features/sound/sound-manager";
import Eos from "@/icons/eos.svg";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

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
        "flex bg-dark-3 items-center flex-col justify-center w-full h-full relative z-50! gap-4 animate-fade-in-up overflow-hidden",
      )}
    >
      <motion.div
        className="absolute w-1/2 bottom-0 left-1/2 h-0.5 -translate-x-1/2 bg-green-1"
        initial={{ width: "50%" }}
        animate={{ width: "0%" }}
        transition={{ duration: countFrom, ease: "linear" }}
      />

      <div className="absolute inset-0 bg-radial from-green-1 to-green-1/60 rounded-full size-96 blur-2xl top-48 -translate-x-1/2 left-1/2 via-transparent" />

      <p className="text-xs font-semibold text-light-3 ">Game starts in</p>
      <div
        className={cn("z-20 text-[56px] font-regular text-green-5 font-bungee")}
      >
        {count}
      </div>

      <div className="flex flex-col gap-2">
        <div className="relative flex w-full flex-row items-center justify-center gap-2 text-xs font-medium text-light-1">
          <Eos className="size-3.5" />{" "}
          <Trans id="battles.waiting_for_eos">Waiting for EOS Block</Trans>
        </div>
        <div className="relative flex w-full flex-col items-center text-sm font-bold text-light-1">
          {"#" + eosBlockId}
        </div>
      </div>
    </div>
  );
}

export default Countdown;
