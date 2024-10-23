"use client";

import Image from "next/image";
import { useState, useRef, useEffect } from "react";

import { useAppContext } from "@/contexts/AppContext/AppContext";
import { Button } from "@/components/Button";

import "@/components/BetInput/BetInput.scss";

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
  risk,
  onRiskChange,
}: BetInputProps) => {
  const [ticker, setTicker] = useState<number>(0.0);

  const { me, isMobile } = useAppContext();
  const balance = me?.wallet.balance || 0.0;
  const [displayBetAmount, setDisplayBetAmount] = useState<string>("");
  // const displaybetAmount = betAmount !== 0 ? betAmount.toString() : "";
  // Ensure two decimal places
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    onBetAmountChange(parseFloat(displayBetAmount));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [displayBetAmount]);

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    const inputElement = e.target as HTMLInputElement;

    // if (value.split(".")[1].length > 2) {
    //   console.log('split')
    // }
    // Handle the case where the input is empty
    if (value === "") {
      setDisplayBetAmount("");
      return;
    }

    // Handle cases where the input is a number
    let newValue = value;

    // Append .00 if the number is valid and does not have decimal places
    if (/^\d+$/.test(value)) {
      newValue = value + ".00";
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
          console.log(e.target);
          // Position cursor just before ".00" otherwise
          inputElement.selectionStart = newValue.length - 3; // Position cursor just before ".00"
          inputElement.selectionEnd = newValue.length - 3; // Ensure cursor position is correct
        }
      }, 0);
    }
  };

  const setAmount = (amount: number) => {
    let value = amount.toString();
    let newValue = value;
    // Append .00 if the number is valid and does not have decimal places
    if (/^\d+$/.test(value)) {
      newValue = value + ".00";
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
    let inputElement = e.target as HTMLInputElement;
    const selectionStart = inputElement.selectionStart;

    if (
      inputElement.value.split(".")[1]?.length > 2 &&
      selectionStart &&
      selectionStart >= inputElement.value.length - 2
    ) {
      console.log(
        "inputElement.value.split('.'): ",
        inputElement.value.split(".")
      );
      e.preventDefault();
    }

    if (e.key === ".") {
      e.preventDefault();
      inputRef.current?.setSelectionRange(
        inputElement.value.length - 2,
        inputElement.value.length - 2
      );
      console.log("inputElement:", inputElement);
      console.log(e);
    }

    if (e.key === "Backspace" && inputElement.value.includes(".")) {
      if (selectionStart === inputElement.value.length - 2) {
        e.preventDefault();
        inputElement.setSelectionRange(
          inputElement.value.length - 3,
          inputElement.value.length - 3
        );
      } else if (
        selectionStart &&
        selectionStart > inputElement.value.length - 2
      ) {
        e.preventDefault();
        // replace the char to the left with 0 of selectionStart and move selectionStart to one left
        inputElement.value =
          inputElement.value.slice(0, selectionStart - 1) +
          "0" +
          inputElement.value.slice(selectionStart);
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

  const doEmitButton = () => {
    console.log("betAmount changed:", betAmount);
  };

  const halfAmount = betAmount / 2;

  return (
    <div
      className={`input-group gradient-border scoped-class-common-input-betinput ${type}`}
    >
      {type !== "no-label" && (
        <div className="input-container">
          <div
            className={`bet-label ${type === "label" ? "absolute-label" : ""}`}
          >
            {isMobile && type === "inside_label" ? "Bet" : "Bet Amount"}
          </div>
          <div className="bet-input">
            <Image
              width={16}
              height={16}
              src="/assets/img/app/chips.svg"
              alt="Chips"
            />
            <input
              type="text"
              onChange={handleInput}
              onKeyDown={handleKeyDown}
              value={displayBetAmount} // Reflects the exact input string
              ref={inputRef}
              placeholder="Amount"
            />
          </div>
        </div>
      )}
      <div className="buttons">
        {!disableExtraButtons && (
          <div className="extra-buttons button-margin">
            <Button className="clear-button" onClick={clear}>
              <span>CLEAR</span>
            </Button>
            <div className="splitter"></div>
            {[0.1, 0.5, 1, 5, 10].map((amount) => (
              <Button
                key={amount.toString()}
                className="button-margin"
                onClick={() => {
                  setAmount(
                    (parseFloat((betAmount * 100).toFixed(2)) + amount * 100) /
                      100
                  );
                  doEmitButton();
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
              className="button-margin"
              onClick={() => {
                setAmount(halfAmount);
                doEmitButton();
              }}
            >
              1/2
            </Button>
            <Button
              onClick={() => {
                setAmount(betAmount * 2);
                doEmitButton();
              }}
            >
              <span>X2</span>
            </Button>
            <Button
              onClick={() => {
                setAmount(Math.min(balance, maxAmount));
                setTicker(ticker + 1);
                doEmitButton();
              }}
            >
              <span>MAX</span>
            </Button>
          </>
        ) : onlyClear ? (
          <div className="plinko-bet-options">
            <Button onClick={clear}>
              <span>CLEAR</span>
            </Button>
          </div>
        ) : plinkoButtons ? (
          <div className="plinko-bet-options">
            <Button type="bet-option" className="clear-button" onClick={clear}>
              <span>CLEAR</span>
            </Button>
            <div className="splitter"></div>
            {[1, 10].map((amount) => (
              <Button
                key={amount.toString()}
                type="bet-option-plinko"
                onClick={() => {
                  setAmount(parseFloat(betAmount.toFixed(2)) + amount);
                  doEmitButton();
                }}
              >
                <span>+{amount}</span>
              </Button>
            ))}
            <Button
              type="bet-option-plinko"
              onClick={() => {
                setAmount(halfAmount);
                doEmitButton();
              }}
            >
              1/2
            </Button>
            <Button
              type="bet-option-plinko"
              onClick={() => {
                setAmount(betAmount * 2);
                doEmitButton();
              }}
            >
              <span>X2</span>
            </Button>
            <Button
              type="bet-option-plinko"
              onClick={() => {
                setAmount(Math.min(balance, maxAmount));
                setTicker(ticker + 1);
                doEmitButton();
              }}
            >
              <span>MAX</span>
            </Button>
          </div>
        ) : onlyButtons ? (
          <div className="plinko-bet-options">
            {[1, 10].map((amount) => (
              <Button
                key={amount.toString()}
                onClick={() => {
                  setAmount(parseFloat(betAmount.toFixed(2)) + amount);
                  doEmitButton();
                }}
              >
                <span>+{amount}</span>
              </Button>
            ))}
            <Button
              className="button-margin"
              onClick={() => {
                setAmount(betAmount / 2);
                doEmitButton();
              }}
            >
              <span>1/2</span>
            </Button>
            <Button
              className="button-margin"
              onClick={() => {
                setAmount(betAmount * 2);
                doEmitButton();
              }}
            >
              <span>X2</span>
            </Button>
            <Button
              className="button-margin"
              onClick={() => {
                setAmount(Math.min(balance, maxAmount));
                setTicker(ticker + 1);
                doEmitButton();
              }}
            >
              <span>MAX</span>
            </Button>
          </div>
        ) : (
          <>
            <Button
              className="button-margin"
              onClick={() => {
                setAmount(betAmount / 2);
                doEmitButton();
              }}
            >
              <span>1/2</span>
            </Button>
            <Button
              className="button-margin"
              onClick={() => {
                setAmount(betAmount * 2);
                doEmitButton();
              }}
            >
              <span>X2</span>
            </Button>
            <Button
              className="button-margin"
              onClick={() => {
                setAmount(Math.min(balance, maxAmount));
                setTicker(ticker + 1);
                doEmitButton();
              }}
            >
              <span>MAX</span>
            </Button>
          </>
        )}
      </div>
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
  betAmount: number;
  onBetAmountChange: (amount: number) => void;
  risk?: "low" | "medium" | "high";
  onRiskChange?: (risk: "low" | "medium" | "high") => void;
}

export { BetInput };
