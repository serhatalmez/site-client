import { Trans } from "@lingui/react/macro";
import { useEffect, useState } from "react";

import { BetInput } from "@/components/bet-input";
import { Button } from "@/components/ui/button";
import { SOUND_KEYS } from "@/features/app/constants/sounds";
import type { UpgraderInputProps } from "@/features/upgrader/types";
import Bolt from "@/icons/bolt.svg";
import UpgradeIcon from "@/icons/upgrader.svg";

import UpgraderRollChanger from "./upgrader-roll-changer";

const UpgraderInput = ({
  minBet,
  maxBet,
  amount,
  setAmount,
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
    <div className="z-50 flex h-full flex-col items-center justify-center gap-3 rounded-b-xl bg-dark-2 p-6 2xl:rounded-b-none 2xl:rounded-l-xl">
      <div className="flex flex-col gap-3">
        <div className="text-sm font-medium text-light-2">
          <Trans id="upgrader.playAmount">Play Amount</Trans>
        </div>
        <BetInput
          variant="no-extra-buttons"
          minAmount={minBet}
          maxAmount={maxBet}
          betAmount={amount}
          onBetAmountChange={setAmount}
          buttonPressSound={true}
          inputClassName="w-full h-12"
          disabled={inputDisabled}
          useBlur={true}
          tempValue={tempValue}
          setTempValue={setTempValue}
        />
      </div>
      <div className="flex w-full gap-3">
        <UpgraderRollChanger
          rollType={rollType}
          setRollType={setRollType}
          odds={odds}
          disabled={disabled}
          setOdds={setOdds}
          minBet={minBet}
          maxBet={maxBet}
          skinValue={skinValue || null}
        />
      </div>
      <div className="flex w-full items-center justify-between gap-3">
        <Button
          variant="flat"
          className="w-full"
          disabled={
            disabled ||
            skinValue === null ||
            amount <= 0 ||
            Boolean(odds && (odds < 0.01 || odds > 80))
          }
          onClick={handlePlay}
          sound={SOUND_KEYS.BATTLE_BUTTON_CLICK}
        >
          <div className="flex items-center gap-2">
            <UpgradeIcon className="size-4" />
            <Trans id="upgrader.play">Upgrade</Trans>
          </div>
        </Button>
        <Button
          variant={fastMode ? "toggleEnabled" : "toggleDisabled"}
          size={"icon"}
          className="shrink-0"
          onClick={() => setFastMode(!fastMode)}
          disabled={disabled}
        >
          <Bolt className="size-4" />
        </Button>
      </div>
    </div>
  );
};

export default UpgraderInput;
