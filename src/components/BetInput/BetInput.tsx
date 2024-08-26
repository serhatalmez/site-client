import Image from "next/image";
import { useState } from "react";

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
  const [ticker, setTicker] = useState<number>(0);

  const { me } = useAppContext();

  const balance = me?.wallet.balance || 0;

  const displaybetAmount = betAmount.toString();

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    onBetAmountChange(parseFloat(e.target.value));
  };

  const clear = () => {
    onBetAmountChange(0);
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
            Bet Amount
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
              value={displaybetAmount}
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
                  onBetAmountChange(betAmount + amount);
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
                onBetAmountChange(halfAmount);
                doEmitButton();
              }}
            >
              1/2
            </Button>
            <Button
              onClick={() => {
                onBetAmountChange(betAmount * 2);
                doEmitButton();
              }}
            >
              <span>X2</span>
            </Button>
            <Button
              onClick={() => {
                onBetAmountChange(balance < maxAmount ? balance : maxAmount);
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
                  onBetAmountChange(betAmount + amount);
                  doEmitButton();
                }}
              >
                <span>+{amount}</span>
              </Button>
            ))}
            <Button
              type="bet-option-plinko"
              onClick={() => {
                onBetAmountChange(halfAmount);
                doEmitButton();
              }}
            >
              1/2
            </Button>
            <Button
              type="bet-option-plinko"
              onClick={() => {
                onBetAmountChange(betAmount * 2);
                doEmitButton();
              }}
            >
              <span>X2</span>
            </Button>
            <Button
              type="bet-option-plinko"
              onClick={() => {
                onBetAmountChange(balance < maxAmount ? balance : maxAmount);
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
                  onBetAmountChange(betAmount + amount);
                  doEmitButton();
                }}
              >
                <span>+{amount}</span>
              </Button>
            ))}
            <Button
              className="button-margin"
              onClick={() => {
                onBetAmountChange(betAmount / 2);
                doEmitButton();
              }}
            >
              <span>1/2</span>
            </Button>
            <Button
              className="button-margin"
              onClick={() => {
                onBetAmountChange(betAmount * 2);
                doEmitButton();
              }}
            >
              <span>X2</span>
            </Button>
            <Button
              className="button-margin"
              onClick={() => {
                onBetAmountChange(balance);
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
                onBetAmountChange(betAmount / 2);
                doEmitButton();
              }}
            >
              <span>1/2</span>
            </Button>
            <Button
              className="button-margin"
              onClick={() => {
                onBetAmountChange(betAmount * 2);
                doEmitButton();
              }}
            >
              <span>X2</span>
            </Button>
            <Button
              className="button-margin"
              onClick={() => {
                onBetAmountChange(balance);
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
