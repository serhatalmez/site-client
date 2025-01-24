"use client";

import { useRef, useState } from "react";
import { twMerge } from "tailwind-merge";
import { useShallow } from "zustand/react/shallow";

import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";
import { useAppStore } from "@/features/app/store";

import { Divider } from "./ui/divider";

const BetInput = ({
  type,
  maxAmount = 1000,
  minAmount = 0.01,
  disableExtraButtons = false,
  upgraderButtons = false,
  onlyClear = false,
  plinkoButtons = false,
  onlyButtons = false,
  betAmount,
  onBetAmountChange,
  // risk,
  // onRiskChange,
  className = "",
  inputClassName = "",
}: BetInputProps) => {
  const [ticker, setTicker] = useState<number>(0.0);

  const { me, isSiteLoading } = useAppStore(
    useShallow((state) => ({
      me: state.me,
      isSiteLoading: state.isSiteLoading,
    })),
  );

  const balance = me?.wallet.balance || 0.0;

  const inputRef = useRef<HTMLInputElement>(null);

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    // maximum 2 decimal places
    const amount = parseFloat(value);
    if (amount > maxAmount || amount < minAmount) {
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

  const halfAmount = betAmount / 2;

  return (
    <div
      className={twMerge(
        "flex justify-between rounded-md p-1 bg-gray-main !shadow-bet-inner border border-gray-b",
        isSiteLoading && "min-h-[48px] !animate-pulse !bg-skeleton-gray",
        className && className,
      )}
    >
      {!isSiteLoading && (
        <>
          {type !== "no-label" && (
            <div className="flex w-full">
              <div className="hidden h-full items-center justify-center whitespace-nowrap rounded-md border border-gray-secondary bg-dark-secondary px-4 text-sm text-foreground md:flex">
                Play Amount
              </div>
              <div className="flex w-full items-center gap-2 pl-4">
                <Icons.Coin size="size-8" />
                <input
                  type="number"
                  className={twMerge(
                    "font-semibold text-white placeholder:font-normal placeholder:text-foreground",
                    inputClassName && inputClassName,
                  )}
                  onChange={handleInput}
                  placeholder="10.00"
                  value={betAmount > 0 ? betAmount : ""}
                  ref={inputRef}
                />
              </div>
            </div>
          )}
          <div className="flex gap-2 max-md:pr-px">
            {!disableExtraButtons && (
              <div className="flex gap-2 max-md:hidden">
                <Divider />
                <Button variant="secondary" className="px-4" onClick={clear}>
                  <span>Clear</span>
                </Button>
                <Divider size="one-md" />
                {[0.1, 0.5, 1, 5, 10].map((amount) => (
                  <Button
                    className="w-12"
                    key={amount.toString()}
                    variant="secondary"
                    onClick={() => {
                      setAmount(
                        (parseFloat((betAmount * 100).toFixed(2)) +
                          amount * 100) /
                          100,
                      );
                    }}
                  >
                    <span>+{amount}</span>
                  </Button>
                ))}
              </div>
            )}

            {upgraderButtons ? (
              <>
                <Button
                  variant="secondary"
                  onClick={() => {
                    setAmount(halfAmount);
                  }}
                  className="w-12"
                >
                  1/2
                </Button>
                <Button
                  className="w-12"
                  onClick={() => {
                    setAmount(betAmount * 2);
                  }}
                >
                  <span>x2</span>
                </Button>
                <Button
                  className="w-12"
                  onClick={() => {
                    setAmount(Math.min(balance, maxAmount));
                    setTicker(ticker + 1);
                  }}
                >
                  <span>Max</span>
                </Button>
              </>
            ) : onlyClear ? (
              <div className="plinko-bet-options">
                <Button variant="secondary">
                  <span>Clear</span>
                </Button>
              </div>
            ) : plinkoButtons ? (
              <div className="plinko-bet-options">
                <Button variant="secondary" onClick={clear}>
                  <span>Clear</span>
                </Button>
                <div className="splitter" />
                {[1, 10].map((amount) => (
                  <Button
                    key={amount.toString()}
                    variant="secondary"
                    onClick={() => {
                      setAmount(parseFloat(betAmount.toFixed(2)) + amount);
                    }}
                  >
                    <span>+{amount}</span>
                  </Button>
                ))}
                <Button
                  variant="secondary"
                  onClick={() => {
                    setAmount(halfAmount);
                  }}
                >
                  1/2
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => {
                    setAmount(betAmount * 2);
                  }}
                >
                  <span>xx2</span>
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => {
                    setAmount(Math.min(balance, maxAmount));
                    setTicker(ticker + 1);
                  }}
                >
                  <span>Max</span>
                </Button>
              </div>
            ) : onlyButtons ? (
              <div className="plinko-bet-options">
                {[1, 10].map((amount) => (
                  <Button
                    key={amount.toString()}
                    onClick={() => {
                      setAmount(parseFloat(betAmount.toFixed(2)) + amount);
                    }}
                  >
                    <span>+{amount}</span>
                  </Button>
                ))}
                <Button
                  variant="secondary"
                  className="w-12"
                  onClick={() => {
                    setAmount(betAmount / 2);
                  }}
                >
                  <span>1/2</span>
                </Button>
                <Button
                  variant="secondary"
                  className="w-12"
                  onClick={() => {
                    setAmount(betAmount * 2);
                  }}
                >
                  <span>x2</span>
                </Button>
                <Button
                  variant="secondary"
                  className="w-12"
                  onClick={() => {
                    setAmount(Math.min(balance, maxAmount));
                    setTicker(ticker + 1);
                  }}
                >
                  <span>Max</span>
                </Button>
              </div>
            ) : (
              <>
                <Button
                  variant="secondary"
                  className="w-12 max-md:w-10 max-md:px-0"
                  onClick={() => {
                    setAmount(betAmount / 2);
                  }}
                >
                  <span>1/2</span>
                </Button>
                <Button
                  variant="secondary"
                  className="w-12 max-md:w-10 max-md:px-0"
                  onClick={() => {
                    setAmount(betAmount * 2);
                  }}
                >
                  <span>x2</span>
                </Button>
                <Button
                  variant="secondary"
                  className="w-12 max-md:w-12 max-md:px-0"
                  onClick={() => {
                    setAmount(Math.min(balance, maxAmount));
                    setTicker(ticker + 1);
                  }}
                >
                  <span>Max</span>
                </Button>
              </>
            )}
          </div>
        </>
      )}
    </div>
  );
};

interface BetInputProps {
  type: string;
  disableExtraButtons?: boolean;
  upgraderButtons?: boolean;
  onlyClear?: boolean;
  plinkoButtons?: boolean;
  onlyButtons?: boolean;
  maxAmount?: number;
  minAmount?: number;
  betAmount: number;
  onBetAmountChange: (amount: number) => void;
  risk?: "low" | "medium" | "high";
  onRiskChange?: (risk: "low" | "medium" | "high") => void;
  className?: string;
  inputClassName?: string;
}

export { BetInput };
