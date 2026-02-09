"use client";

import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react/macro";
import { useRef } from "react";
import { toast } from "react-hot-toast";
import { useShallow } from "zustand/react/shallow";

import { Button } from "@/components/ui/button";
import { SOUND_KEYS } from "@/features/app/constants/sounds";
import { useAppStore } from "@/features/app/store";
import { soundManager } from "@/features/sound/sound-manager";
import Coin from "@/icons/coin.svg";
import { cn } from "@/lib/utils";
import { Input } from "./ui/input";

interface BetInputProps {
  variant?: "default" | "seperated" | "no-extra-buttons" | "no-buttons";
  maxAmount?: number;
  minAmount?: number;
  betAmount: number;
  onBetAmountChange: (amount: number) => void;
  inputClassName?: string;
  inputVariant?: "default" | "tertiary";
  buttonPressSound?: boolean;
  disabled?: boolean;
  useBlur?: boolean;
  tempValue?: number;
  setTempValue?: (value: number) => void;
}

const BetInput = ({
  variant = "default",
  maxAmount = 1000,
  minAmount = 0.01,
  betAmount,
  onBetAmountChange,
  inputVariant,
  inputClassName = "",
  buttonPressSound = true,
  disabled = false,
  useBlur = false,
  tempValue = 0,
  setTempValue = () => {},
}: BetInputProps) => {
  // Get user balance from store
  const { me } = useAppStore(useShallow((state) => ({ me: state.me })));
  const balance = me?.wallet.balance || 0.0;
  const inputRef = useRef<HTMLInputElement>(null);

  // Helper to play button sound
  const playButtonSound = () => {
    if (buttonPressSound) {
      soundManager.play(SOUND_KEYS.MINES_TILE_HOVER);
    }
  };

  // Helper to clamp and set amount
  const setAmount = (amount: number) => {
    const clamped = Math.max(
      minAmount,
      Math.min(maxAmount, parseFloat(amount.toFixed(2))),
    );
    onBetAmountChange(clamped);
  };

  // Handle direct input change
  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.target.value);
    if (isNaN(value)) {
      setAmount(minAmount);
      return;
    }
    setAmount(value);
  };

  // Handle input with blur (for temp value)
  const handleInputWithBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    if (!useBlur) return;
    const value = parseFloat(e.target.value);
    setTempValue(isNaN(value) ? 0 : value);
  };

  // On blur, commit temp value to bet amount
  const handleBlur = () => {
    if (!useBlur) return;
    const amount = tempValue;
    setAmount(isNaN(amount) ? minAmount : amount);
    if (amount < minAmount) {
      toast.error(`Minimum bet amount for this item is ${minAmount} coins.`);
      setTempValue(minAmount);
      return;
    }

    if (amount > maxAmount) {
      toast.error(`Maximum bet amount for this item is ${maxAmount} coins.`);
      setTempValue(maxAmount);
      return;
    }
    setTempValue(amount);
  };

  // Clear input
  const clear = () => {
    setAmount(0);
    setTempValue(0);
  };

  // Helper for extra amount buttons
  const handleAddAmount = (amount: number) => {
    playButtonSound();
    setAmount(betAmount + amount);
  };

  // Helper for 1/2 button
  const handleHalf = () => {
    playButtonSound();
    setAmount(betAmount / 2);
  };

  // Helper for x2 button
  const handleDouble = () => {
    playButtonSound();
    if (betAmount <= 0) return;
    setAmount(Math.min(betAmount * 2, maxAmount, balance));
  };

  // Helper for MAX button
  const handleMax = () => {
    playButtonSound();
    setAmount(Math.min(balance, maxAmount));
  };

  return (
    <div
      className={cn(
        "flex flex-col gap-1 items-center justify-center",
        variant === "seperated" && "gap-0.5",
      )}
    >
      <Input
        type="number"
        variant={inputVariant || "secondary"}
        icon={Coin}
        inputSize="xl"
        className={cn(
          variant === "seperated" ? "rounded-b-none" : "",
          inputClassName,
        )}
        onChange={useBlur ? handleInputWithBlur : handleInput}
        onBlur={useBlur ? handleBlur : undefined}
        placeholder={i18n._({
          id: "enter.play.amount",
          message: "Enter bet amount",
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
        disabled={disabled}
        right={
          variant !== "seperated" &&
          variant !== "no-buttons" && (
            <div className="flex items-center gap-6 pr-3">
              <div className="flex gap-6 max-md:hidden">
                <Button
                  variant="link"
                  className="h-9 px-2"
                  onClick={clear}
                  disabled={disabled}
                >
                  <span>
                    <Trans id="bet.input.clear">CLEAR</Trans>
                  </span>
                </Button>
                {variant !== "no-extra-buttons" && (
                  <>
                    {[0.1, 0.5, 1, 5, 10].map((amount) => (
                      <Button
                        className="h-9 w-12"
                        key={amount}
                        variant="link"
                        onClick={() => handleAddAmount(amount)}
                        disabled={disabled}
                      >
                        <span>+{amount}</span>
                      </Button>
                    ))}
                  </>
                )}
              </div>
              <Button
                variant="link"
                className="max-[1738px]:w-fit max-[1738px]:px-2  max-md:w-10 max-md:px-0"
                onClick={handleHalf}
                disabled={disabled}
              >
                <span>1/2</span>
              </Button>
              <Button
                variant="link"
                className="max-[1738px]:w-fit max-[1738px]:px-2 max-md:w-10 max-md:px-0"
                onClick={handleDouble}
                disabled={disabled}
              >
                <span>x2</span>
              </Button>
              <Button
                variant="link"
                className="max-[1738px]:w-fit max-[1738px]:px-2 max-md:w-12 max-md:px-0"
                onClick={handleMax}
                disabled={disabled}
              >
                <span>MAX</span>
              </Button>
            </div>
          )
        }
      />

      {variant === "seperated" && (
        <div className="flex items-center justify-between gap-0.5 w-full">
          <Button
            variant="ghost"
            className={cn(
              "w-full rounded-none bg-dark-1 rounded-bl-lg  font-bold text-light-3 text-xs",
              inputVariant === "tertiary" && "bg-dark-2",
            )}
            size="sm-icon"
            onClick={clear}
            disabled={disabled}
          >
            <span>
              <Trans id="bet.input.clear">CLEAR</Trans>
            </span>
          </Button>
          <Button
            variant="ghost"
            className={cn(
              "w-full rounded-none bg-dark-1 font-bold text-light-3 text-xs",
              inputVariant === "tertiary" && "bg-dark-2",
            )}
            size="sm-icon"
            onClick={handleHalf}
            disabled={disabled}
          >
            <span>1/2</span>
          </Button>
          <Button
            variant="ghost"
            className={cn(
              "w-full rounded-none bg-dark-1 font-bold text-light-3 text-xs",
              inputVariant === "tertiary" && "bg-dark-2",
            )}
            size="sm-icon"
            onClick={handleDouble}
            disabled={disabled}
          >
            <span>x2</span>
          </Button>
          <Button
            variant="ghost"
            className={cn(
              "w-full rounded-none bg-dark-1 font-bold rounded-br-lg  text-light-3 text-xs",
              inputVariant === "tertiary" && "bg-dark-2",
            )}
            size="sm-icon"
            onClick={handleMax}
            disabled={disabled}
          >
            <span>MAX</span>
          </Button>
        </div>
      )}
    </div>
  );
};

export { BetInput };
