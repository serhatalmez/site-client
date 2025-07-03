"use client";
import { useState } from "react";

import type { RollType } from "@/features/upgrader/types";

import UpgraderBetInput from "./components/upgrader-bet-input";
import UpgraderHeader from "./components/upgrader-header";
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
  >("selected");

  return (
    <>
      <div className="sm:main-padding relative z-10 flex size-full items-center justify-center px-2">
        <div className="relative flex w-full max-w-[1000px] flex-col gap-4 xl:max-w-[1200px]">
          <UpgraderHeader />
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-8">
              <UpgraderBetInput
                amount={playAmount}
                setAmount={setPlayAmount}
                maxBet={100}
                disabled={false}
                multiplier={playMultiplier}
                setMultiplier={setPlayMultiplier}
                rollType={rollType}
                setRollType={setRollType}
                skinValue={skinValue}
                handlePlay={() => {}}
              />
              <UpgraderWheel />
              <UpgraderResult type={resultType} />
            </div>
          </div>
          <UpgraderItemsList />
        </div>
      </div>
    </>
  );
}
