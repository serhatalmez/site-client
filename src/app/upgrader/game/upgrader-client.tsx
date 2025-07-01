"use client";
import { useState } from "react";

import UpgraderHeader from "../components/upgrader-header";
import UpgraderBetInput from "./upgrader-bet-input";
import UpgraderResult from "./upgrader-result";
import UpgraderWheel from "./upgrader-wheel";

const UpgraderClient = () => {
  const [selectedSkin, setSelectedSkin] = useState<string | null>(null);
  const [skinValue, setSkinValue] = useState<number | null>(null);
  const [resultType, setResultType] = useState<
    "selected" | "success" | "fail" | "empty"
  >("selected");
  const [playAmount, setPlayAmount] = useState(0);
  return (
    <div className="relative flex w-full max-w-[1000px] flex-col gap-4 xl:max-w-[1200px]">
      <UpgraderHeader />
      <div className="flex flex-col gap-6">
        <div className="flex items-center gap-8">
          <UpgraderBetInput
            amount={playAmount}
            setAmount={setPlayAmount}
            maxBet={100}
            disabled={false}
          />
          <UpgraderWheel />
          <UpgraderResult type={resultType} />
        </div>
      </div>
    </div>
  );
};

export default UpgraderClient;
