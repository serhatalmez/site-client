"use client";
import { useState } from "react";

import type { RollType } from "@/features/upgrader/types";

import UpgraderHeader from "./components/upgrader-header";
import UpgraderInput from "./components/upgrader-input";
import UpgraderItemsList from "./game/upgrader-items-list";
import UpgraderResult from "./game/upgrader-result";
import UpgraderWheel from "./game/upgrader-wheel";

export default function Upgrader() {
  const [playAmount, setPlayAmount] = useState(0);
  const [playMultiplier, setPlayMultiplier] = useState(1);
  const [rollType, setRollType] = useState<RollType>("UNDER");
  const [selectedSkin, setSelectedSkin] = useState<string | null>(null);
  const [skinValue, setSkinValue] = useState<number | null>(null);
  const [resultType, setResultType] = useState<
    "selected" | "success" | "fail" | "empty"
  >("empty");
  const [odds, setOdds] = useState(25.5);

  return (
    <>
      <div className="sm:main-padding relative z-10 flex size-full items-center justify-center px-2">
        <div className="relative flex w-full max-w-[1000px] flex-col gap-4 xl:max-w-[1200px]">
          <UpgraderHeader />
          <div className="flex items-center gap-8 max-md:flex-col-reverse max-md:gap-2">
            <UpgraderInput
              amount={playAmount}
              setAmount={setPlayAmount}
              maxBet={100}
              disabled={false}
              multiplier={playMultiplier}
              setMultiplier={setPlayMultiplier}
              rollType={rollType}
              setRollType={setRollType}
              odds={odds}
              skinValue={skinValue}
              handlePlay={() => {}}
            />
            <UpgraderWheel odds={25} />
            <UpgraderResult type={resultType} />
          </div>
          <UpgraderItemsList />
        </div>
      </div>
    </>
  );
}
