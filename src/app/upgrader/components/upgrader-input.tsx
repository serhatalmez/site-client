import { Trans } from "@lingui/react/macro";
import { useEffect, useState } from "react";

import { BetInput } from "@/components/bet-input";
import { Button } from "@/components/ui/button";
import { SOUND_KEYS } from "@/features/app/constants/sounds";
import type { UpgraderInputProps } from "@/features/upgrader/types";
import Bolt from "@/icons/bolt.svg";
import Coin from "@/icons/coin.svg";
import { cn } from "@/lib/utils";

import UpgradeMultiplierInput from "./upgrader-multiplier-input";
import UpgraderRollChanger from "./upgrader-roll-changer";
const UpgraderInput = ({
  minBet,
  maxBet,
  amount,
  setAmount,
  multiplier,
  disabled,
  rollType,
  setRollType,
  odds,
  skinValue,
  handlePlay,
  setOdds,
  fastMode,
  setFastMode,
  inputDisabled,
}: UpgraderInputProps) => {
  const [tempValue, setTempValue] = useState(amount);

  useEffect(() => {
    setTempValue(amount);
  }, [amount]);

  return (
    <div className="z-50 flex max-w-96 flex-col gap-6">
      <div className="flex  flex-col gap-2.5">
        <div className="text-sm font-medium text-light-4">
          <Trans id="upgrader.playAmount">Play Amount</Trans>
        </div>
        <BetInput
          variant="no-extra-buttons"
          minAmount={minBet}
          maxAmount={maxBet}
          betAmount={amount}
          onBetAmountChange={setAmount}
          buttonPressSound={true}
          inputClassName="w-full bg-dark-1 flex items-center justify-center rounded-lg"
          disabled={inputDisabled}
          useBlur={true}
          tempValue={tempValue}
          setTempValue={setTempValue}
        />
      </div>
      <div className="flex flex-col gap-2.5">
        <div className="text-sm font-medium text-light-4">
          <Trans id="upgrader.multiplier">Multiplier</Trans>
        </div>
        <div className="flex items-center gap-2 max-md:flex-col">
          <UpgradeMultiplierInput
            multiplier={multiplier}
            setOdds={setOdds}
            disabled={disabled}
          />
          <UpgraderRollChanger
            rollType={rollType}
            setRollType={setRollType}
            odds={odds}
            disabled={disabled}
            setOdds={setOdds}
          />
        </div>
      </div>
      <div className="flex w-full items-center gap-2.5">
        <Button
          variant="default"
          className="w-full rounded-lg"
          disabled={disabled || skinValue === null || amount <= 0}
          onClick={handlePlay}
          sound={SOUND_KEYS.BATTLE_BUTTON_CLICK}
        >
          <div className="flex items-center gap-2">
            <Trans id="upgrader.play">Upgrade</Trans>
            <div className="flex items-center gap-1">
              <Coin className="size-4" />
              <span className="text-sm font-bold">{amount.toFixed(2)}</span>
            </div>
          </div>
        </Button>
        <Button
          variant="ghost"
          size={"icon"}
          onClick={() => setFastMode(!fastMode)}
          className={cn(
            "relative group hover:bg-dark-1",
            fastMode && "bg-yellow-4 hover:bg-yellow-4",
          )}
          disabled={disabled}
        >
          <Bolt
            className={`!size-3 text-light-3 transition-all duration-300 ease-in-out group-hover:text-yellow-1 ${
              fastMode ? "text-yellow-2" : "text-light-3"
            }`}
          />
          <span className="sr-only">
            {" "}
            <Trans id="upgrader.toggleFastMode">Toggle Fast Mode</Trans>
          </span>
        </Button>
      </div>
    </div>
  );
};

export default UpgraderInput;
