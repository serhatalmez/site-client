"use client";

import { useEffect, useRef, useState } from "react";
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
  const [displayBetAmount, setDisplayBetAmount] = useState<string>("0.00");
  // const displaybetAmount = betAmount !== 0 ? betAmount.toString() : "";
  // Ensure two decimal places
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    onBetAmountChange(parseFloat(displayBetAmount));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [displayBetAmount]);

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    const inputElement = e.target as HTMLInputElement;

    // if (value.split(".")[1].length > 2) {
    //   console.log('split')
    // }
    // Handle the case where the input is empty
    if (value === "") {
      setDisplayBetAmount("0.00");
      return;
    }

    // Handle cases where the input is a number
    let newValue = value;

    // Append .00 if the number is valid and does not have decimal places
    if (/^\d+$/.test(value)) {
      newValue = `${value}.00`;
    } else if (/^\d*\.\d*$/.test(value)) {
      // Ensure there's no extra decimal places if value is valid
      const parts = value.split(".");
      if (parts[1]?.length > 2) {
        newValue = `${parts[0]}.${parts[1].slice(0, 2)}`;
      }
    }

    // Validate input using regex and ensure it's within the maxAmount
    if (
      /^\d*(\.\d{0,2})?$/.test(newValue) &&
      (newValue === "" || parseFloat(newValue) <= maxAmount)
    ) {
      setDisplayBetAmount(newValue);

      // Adjust cursor position
      setTimeout(() => {
        if (inputElement.selectionStart !== null) {
          // Position cursor just before ".00" otherwise
          inputElement.selectionStart = newValue.length - 3; // Position cursor just before ".00"
          inputElement.selectionEnd = newValue.length - 3; // Ensure cursor position is correct
        }
      }, 0);
    }
  };

  const setAmount = (amount: number) => {
    const value = amount.toString();
    let newValue = value;
    // Append .00 if the number is valid and does not have decimal places
    if (/^\d+$/.test(value)) {
      newValue = `${value}.00`;
    } else if (/^\d*\.\d*$/.test(value)) {
      // Ensure there's no extra decimal places if value is valid
      const parts = value.split(".");
      if (parts[1]?.length > 2) {
        newValue = `${parts[0]}.${parts[1].slice(0, 2)}`;
      }
    }

    if (isNaN(amount)) {
      newValue = "0.00";
    }

    setDisplayBetAmount(newValue);
    onBetAmountChange(parseFloat(newValue));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const inputElement = e.target as HTMLInputElement;
    const { selectionStart } = inputElement;

    if (
      inputElement.value.split(".")[1]?.length > 2 &&
      selectionStart &&
      selectionStart >= inputElement.value.length - 2
    ) {
      e.preventDefault();
    }

    if (e.key === ".") {
      e.preventDefault();
      inputRef.current?.setSelectionRange(
        inputElement.value.length - 2,
        inputElement.value.length - 2,
      );
    }

    if (e.key === "Backspace" && inputElement.value.includes(".")) {
      if (selectionStart === inputElement.value.length - 2) {
        e.preventDefault();
        inputElement.setSelectionRange(
          inputElement.value.length - 3,
          inputElement.value.length - 3,
        );
      } else if (
        selectionStart &&
        selectionStart > inputElement.value.length - 2
      ) {
        e.preventDefault();
        // replace the char to the left with 0 of selectionStart and move selectionStart to one left
        inputElement.value = `${inputElement.value.slice(
          0,
          selectionStart - 1,
        )}0${inputElement.value.slice(selectionStart)}`;
        inputElement.setSelectionRange(selectionStart - 1, selectionStart - 1);
      }
    }
    if (
      /^[0-9]$/.test(e.key) &&
      selectionStart &&
      selectionStart >= inputElement.value.length - 2
    ) {
      e.preventDefault();
      // set one character to right of selectionStart to e.key and move selectionStart to one right
      inputElement.value =
        inputElement.value.slice(0, selectionStart) +
        e.key +
        inputElement.value.slice(selectionStart + 1);
      inputElement.setSelectionRange(selectionStart + 1, selectionStart + 1);
    }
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
                  type="text"
                  className={twMerge(
                    "font-semibold text-gold-main",
                    inputClassName && inputClassName,
                  )}
                  onChange={handleInput}
                  onKeyDown={handleKeyDown}
                  value={displayBetAmount}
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
