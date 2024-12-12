"use client";

import { useRef, useState } from "react";
import { twMerge } from "tailwind-merge";
import { useShallow } from "zustand/react/shallow";

import { Box } from "@/components/box";
import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";
import { useAppStore } from "@/features/app/store";

import { Divider } from "./ui/divider";

const BetInput = ({
  type,
  maxAmount = 1000,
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
  const { me, isMobile, isSiteLoading } = useAppStore(
    useShallow((state) => ({
      me: state.me,
      isMobile: state.isMobile,
      isSiteLoading: state.isSiteLoading,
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

  const halfAmount = betAmount / 2;

  return (
    <Box
      className={twMerge(
        "flex justify-between rounded-[10px] border-gray-17 p-1",
        isSiteLoading && "min-h-[48px] !animate-pulse !bg-skeleton-gray",
        className && className,
      )}
    >
      {!isSiteLoading && (
        <>
          {type !== "no-label" && (
            <div className="flex w-full">
              <div className="flex h-full items-center justify-center whitespace-nowrap rounded-lg border border-gray-b bg-gray-secondary px-4 text-sm font-light text-white">
                {isMobile || type === "inside_label" ? "Bet" : "Bet Amount"}
              </div>
              <div className="flex w-full items-center gap-2 pl-4">
                <Icons.Coin size="sm" />
                <input
                  type="number"
                  className={twMerge(
                    "font-semibold text-gold-main placeholder:font-normal placeholder:text-gold-main/50",
                    inputClassName && inputClassName,
                  )}
                  onChange={handleInput}
                  placeholder="Enter bet amount..."
                  value={betAmount > 0 ? betAmount : ""}
                  ref={inputRef}
                />
              </div>
            </div>
          )}
          <div className="flex gap-2">
            {!disableExtraButtons && (
              <div className="flex gap-2 max-md:hidden">
                <Divider />
                <Button variant="secondary" className="px-4" onClick={clear}>
                  <span>Clear</span>
                </Button>
                <Divider size="one" />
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
                  className="w-12 max-md:w-8 max-md:px-0"
                  onClick={() => {
                    setAmount(betAmount / 2);
                  }}
                >
                  <span>1/2</span>
                </Button>
                <Button
                  variant="secondary"
                  className="w-12 max-md:w-8 max-md:px-0"
                  onClick={() => {
                    setAmount(betAmount * 2);
                  }}
                >
                  <span>x2</span>
                </Button>
                <Button
                  variant="secondary"
                  className="w-12 max-md:w-9 max-md:px-0"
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
    </Box>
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
  betAmount: number;
  onBetAmountChange: (amount: number) => void;
  risk?: "low" | "medium" | "high";
  onRiskChange?: (risk: "low" | "medium" | "high") => void;
  className?: string;
  inputClassName?: string;
}

export { BetInput };
