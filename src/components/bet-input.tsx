"use client";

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
  onlyClear?: boolean;
  maxAmount?: number;
  minAmount?: number;
  betAmount: number;
  onBetAmountChange: (amount: number) => void;
  inputClassName?: string;
  buttonPressSound?: boolean;
}

const BetInput = ({
  type,
  maxAmount = 1000,
  minAmount = 0.01,
  betAmount,
  onBetAmountChange,
  inputClassName = "",
  buttonPressSound = false,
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
    } else {
      setAmount(amount);
    }
  };

  const setAmount = (amount: number) => {
    const value = parseFloat(amount.toFixed(2));
    onBetAmountChange(value);
  };

  const clear = () => {
    setAmount(0);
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
      <div className="flex w-full items-center gap-2 pl-4">
        <Coin size="size-8" />
        <Input
          type="number"
          className={cn(
            " text-white  placeholder:text-light-4 pl-0 bg-transparent",
            inputClassName,
          )}
          onChange={handleInput}
          placeholder="Enter bet amount"
          value={betAmount > 0 ? betAmount : ""}
          ref={inputRef}
          variant={type === "mines" ? "transparent" : "default"}
        />
      </div>

      <div className="flex items-center gap-2 max-md:pr-px">
        {type && type !== "mines" && (
          <div className="flex gap-2 max-md:hidden">
            <Button variant="secondary" className="h-9 px-2" onClick={clear}>
              <span>CLEAR</span>
            </Button>

            {[0.1, 0.5, 1, 5, 10].map((amount) => (
              <Button
                className="h-9 w-12"
                key={amount.toString()}
                variant="secondary"
                onClick={() => {
                  handleButtonPressSound();
                  setAmount(
                    (parseFloat((betAmount * 100).toFixed(2)) + amount * 100) /
                      100,
                  );
                }}
              >
                <span>+{amount}</span>
              </Button>
            ))}
          </div>
        )}

        <Button
          variant="secondary"
          className="h-9 w-12 max-md:w-10 max-md:px-0"
          onClick={() => {
            handleButtonPressSound();
            setAmount(betAmount / 2);
          }}
        >
          <span>1/2</span>
        </Button>
        <Button
          variant="secondary"
          className="h-9 w-12 max-md:w-10 max-md:px-0"
          onClick={() => {
            handleButtonPressSound();
            setAmount(betAmount * 2);
          }}
        >
          <span>x2</span>
        </Button>
        <Button
          variant="secondary"
          className="h-9 w-12 max-md:w-12 max-md:px-0"
          onClick={() => {
            handleButtonPressSound();
            setAmount(Math.min(balance, maxAmount));
            setTicker(ticker + 1);
          }}
        >
          <span>MAX</span>
        </Button>
      </div>
    </div>
  );
};

export { BetInput };
