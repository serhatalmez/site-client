"use client";

import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react/macro";
import { useRef, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { Button } from "@/components/ui/button";
import { SOUND_KEYS } from "@/constants/sounds";
import { useAppStore } from "@/features/app/store";
import { soundManager } from "@/features/sound/sound-manager";
import Coin from "@/icons/coin.svg";
import { cn } from "@/lib/utils";

import { Input } from "./ui/input";

interface BetInputProps {
  type: string;
  showClear?: boolean;
  noExtraButtons?: boolean;
  maxAmount?: number;
  minAmount?: number;
  betAmount: number;
  onBetAmountChange: (amount: number) => void;
  inputClassName?: string;
  buttonPressSound?: boolean;
  disabled?: boolean;
  useBlur?: boolean;
  tempValue?: number;
  setTempValue?: (value: number) => void;
}

const BetInput = ({
  type,
  showClear = false,
  noExtraButtons = false,
  maxAmount = 1000,
  minAmount = 0.01,
  betAmount,
  onBetAmountChange,
  inputClassName = "",
  buttonPressSound = true,
  disabled = false,
  useBlur = false,
  tempValue = 0,
  setTempValue = () => {},
}: BetInputProps) => {
  const [ticker, setTicker] = useState<number>(0.0);
  const { me } = useAppStore(
    useShallow((state) => ({
      me: state.me,
    })),
  );

  const balance = me?.wallet.balance || 0.0;

  const inputRef = useRef<HTMLInputElement>(null);

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    // maximum 2 decimal places
    const amount = parseFloat(value);
    if (amount > maxAmount) {
      setAmount(maxAmount);
      return;
    }
    if (amount < minAmount) {
      setAmount(minAmount);
      return;
    }
    setAmount(amount);
  };

  const handleInputWithBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    if (!useBlur) return;
    const { value } = e.target;
    const amount = parseFloat(value);
    setTempValue(amount);
  };

  const handleBlur = () => {
    if (!useBlur) return;
    const amount = tempValue;
    if (amount > maxAmount) {
      setTempValue(maxAmount);
      setAmount(maxAmount);
      return;
    }
    if (amount < minAmount) {
      setTempValue(minAmount);
      setAmount(minAmount);
      return;
    }
    setAmount(amount);
  };

  const setAmount = (amount: number) => {
    const value = parseFloat(amount.toFixed(2));
    onBetAmountChange(value);
  };

  const clear = () => {
    setAmount(0);
    setTempValue(0);
  };

  function handleButtonPressSound() {
    if (!buttonPressSound) return;
    soundManager.play(SOUND_KEYS.MINES_TILE_HOVER);
  }

  return (
    <div
      className={cn(
        "flex justify-between rounded-xl p-2 gap-2 bg-dark-1 border border-dark-1",
        inputClassName,
      )}
    >
      <div className="flex w-full items-center gap-2 pl-2">
        <Coin className="size-[18px]" />
        <Input
          type="number"
          className={cn(
            "text-white placeholder:text-light-4 placeholder:pl-0 pl-0 bg-transparent",
            inputClassName,
          )}
          onChange={useBlur ? handleInputWithBlur : handleInput}
          onBlur={useBlur ? handleBlur : undefined}
          placeholder={i18n._({
            id: "enter.play.amount",
            message: "Enter play amount",
          })}
          value={
            useBlur
              ? tempValue > 0
                ? tempValue
                : ""
              : betAmount > 0
                ? betAmount
                : ""
          }
          ref={inputRef}
          variant={type === "mines" ? "transparent" : "default"}
          disabled={disabled}
        />
      </div>

      <div className="flex items-center gap-2 max-md:pr-px">
        <div className="flex gap-2 max-md:hidden">
          {showClear && (
            <Button
              variant="ghost"
              className="h-9 px-2"
              onClick={clear}
              disabled={disabled}
            >
              <span>
                <Trans id="bet.input.clear">CLEAR</Trans>
              </span>
            </Button>
          )}

          {!noExtraButtons && (
            <>
              {[0.1, 0.5, 1, 5, 10].map((amount) => (
                <Button
                  className="h-9 w-12"
                  key={amount.toString()}
                  variant="ghost"
                  onClick={() => {
                    handleButtonPressSound();

                    if (betAmount + amount > maxAmount) {
                      setAmount(maxAmount);
                      return;
                    }

                    setAmount(
                      (parseFloat((betAmount * 100).toFixed(2)) +
                        amount * 100) /
                        100,
                    );
                  }}
                  disabled={disabled}
                >
                  <span>+{amount}</span>
                </Button>
              ))}
            </>
          )}
        </div>

        <Button
          variant="ghost"
          className="h-9 w-12 max-md:w-10 max-md:px-0"
          onClick={() => {
            handleButtonPressSound();
            if (betAmount / 2 < minAmount) {
              setAmount(minAmount);
            } else {
              setAmount(betAmount / 2);
            }
          }}
          disabled={disabled}
        >
          <span>1/2</span>
        </Button>
        <Button
          variant="ghost"
          className="h-9 w-12 max-md:w-10 max-md:px-0"
          onClick={() => {
            handleButtonPressSound();
            if (betAmount <= 0) return;
            if (betAmount * 2 > maxAmount) {
              setAmount(maxAmount);
              return;
            }
            if (betAmount * 2 > balance) {
              setAmount(balance);
              return;
            }
            setAmount(betAmount * 2);
          }}
          disabled={disabled}
        >
          <span>x2</span>
        </Button>
        <Button
          variant="ghost"
          className="h-9 w-12 max-md:w-12 max-md:px-0"
          onClick={() => {
            handleButtonPressSound();
            setAmount(Math.min(balance, maxAmount));
            setTicker(ticker + 1);
          }}
          disabled={disabled}
        >
          <span>MAX</span>
        </Button>
      </div>
    </div>
  );
};

export { BetInput };
