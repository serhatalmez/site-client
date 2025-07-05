import { BetInput } from "@/components/bet-input";
import { Button } from "@/components/ui/button";
import type { UpgraderInputProps } from "@/features/upgrader/types";

import UpgradeMultiplierInput from "./upgrader-multiplier-input";
import UpgraderRollChanger from "./upgrader-roll-changer";

const UpgraderInput = ({
  maxBet,
  amount,
  setAmount,
  multiplier,
  setMultiplier,
  disabled = false,
  rollType,
  setRollType,
  odds,
  skinValue,
  handlePlay,
}: UpgraderInputProps) => {
  return (
    <div className="flex flex-col gap-6 rounded-lg bg-dark-2 p-6 max-md:-mt-6">
      <div className="flex flex-col gap-2.5">
        <div className="text-sm font-medium text-light-4">Play Amount</div>
        <BetInput
          type="mines"
          maxAmount={maxBet}
          minAmount={0.01}
          noExtraButtons={true}
          showClear={true}
          betAmount={amount}
          onBetAmountChange={setAmount}
          buttonPressSound={true}
          inputClassName="w-full bg-dark-1 flex items-center justify-center rounded-lg"
          disabled={disabled}
        />
      </div>
      <div className="flex flex-col gap-2.5">
        <div className="text-sm font-medium text-light-4">Multiplier</div>
        <div className="flex items-center gap-2 max-md:flex-col">
          <UpgradeMultiplierInput
            multiplier={multiplier}
            setMultiplier={setMultiplier}
            disabled={disabled}
          />
          <UpgraderRollChanger
            rollType={rollType}
            setRollType={setRollType}
            odds={odds}
          />
        </div>
      </div>
      <Button
        variant="default"
        className="w-full rounded-lg"
        disabled={disabled || skinValue === null || amount <= 0}
        onClick={handlePlay}
      >
        Upgrade {skinValue ? `(${skinValue})` : ""}
      </Button>
    </div>
  );
};

export default UpgraderInput;
