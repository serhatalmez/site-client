import { Trans } from "@lingui/react/macro";
import { useEffect, useState } from "react";

import { BetInput } from "@/components/bet-input";
import { Button } from "@/components/ui/button";
import type { UpgraderInputProps } from "@/features/upgrader/types";
import Bolt from "@/icons/bolt.svg";
import UpgradeIcon from "@/icons/upgrader.svg";
import { cn } from "@/lib/utils";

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
    <div className="bg-dark-2 z-50 flex h-full flex-col items-center justify-center gap-4 rounded-b-xl p-6 2xl:rounded-b-none 2xl:rounded-l-xl">
      <div className="flex flex-col gap-3">
        <div className="text-xs font-semibold  text-light-2">
          <Trans id="upgrader.playAmount">Bet Amount</Trans>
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
          variant="green"
          className="w-full"
          disabled={
            disabled ||
            skinValue === null ||
            amount <= 0 ||
            Boolean(!odds || odds < 0.01 || odds > 80)
          }
          onClick={handlePlay}
        >
          <div className="flex items-center gap-2">
            {/* <UpgradeIcon className="size-4" /> */}
            <Trans id="upgrader.play">Upgrade</Trans>
          </div>
        </Button>
        <Button
          variant={"ghost"}
          size={"icon"}
          className="shrink-0"
          onClick={() => setFastMode(!fastMode)}
          disabled={disabled}
        >
          <Bolt
            className={cn("text-light-2 size-4", fastMode && "text-green-5")}
          />
        </Button>
      </div>
    </div>
  );
};

export default UpgraderInput;
