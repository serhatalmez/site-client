import { ChevronLeft } from "lucide-react";
import { useState } from "react";

import Coin from "@/icons/coin.svg";
import Info from "@/icons/info_filled.svg";

import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
interface ICreditCardProps {
  creditCardsToggle: boolean;
  setCreditCardsToggle: (value: boolean) => void;
}

const CashierCardInfo = ({
  creditCardsToggle,
  setCreditCardsToggle,
}: ICreditCardProps) => {
  const [coinAmount, setCoinAmount] = useState<number>(0);
  const [firstName, setFirstName] = useState<string>("");
  const [lastName, setLastName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const rate = 1.64; // Placeholder for the rate, replace with actual logic to get the rate
  const onCoinAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCoinAmount(parseFloat(e.target.value));
  };

  if (!creditCardsToggle) return null;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex w-full flex-col">
        <Button
          variant="secondary"
          className="w-fit px-3"
          onClick={() => setCreditCardsToggle(false)}
        >
          <ChevronLeft className="-ml-1" />
          Back
        </Button>
      </div>
      <div className="flex flex-col gap-6">
        <div className="flex w-full items-center justify-between">
          <span className="text-sm font-semibold text-light-2">Fiat</span>
          <span className="text-[10px] font-light text-light-3">
            PROVIDED BY NICHECLEAR
          </span>
        </div>
        <div className="flex w-full flex-col items-center gap-3">
          <div className="flex w-full items-center gap-4">
            <Input
              value={coinAmount}
              onChange={onCoinAmountChange}
              type="number"
              className="h-12 w-full font-semibold text-[#9DA6C0] placeholder:font-semibold"
              placeholder="0.00"
              icon={<Coin className="ml-1 size-[18px]" />}
            />

            <div className="text-sm text-light-3">=</div>
            <Input
              value={coinAmount > 0 ? (coinAmount / rate).toFixed(2) : 0}
              readOnly
              className="h-12 w-full font-semibold text-[#9DA6C0] placeholder:font-semibold"
              placeholder="0.00"
              icon={
                <span className="ml-2 text-sm font-semibold text-yellow-1">
                  $
                </span>
              }
            />
          </div>
          <div className="flex w-full items-center justify-between text-xs font-medium text-light-3">
            <span>Min. 5 / Max. 1000</span>
            <span className="flex items-center gap-1">
              $1 = <Coin />
              1.64
            </span>
          </div>
        </div>
        <div className="flex w-full gap-2.5">
          <div className="flex w-full flex-col gap-3">
            <span className="text-xs font-semibold text-light-2">
              First Name
            </span>
            <Input
              value={firstName}
              className="] h-12 w-full font-semibold text-[#9DA6C0] placeholder:font-semibold"
              placeholder="John"
              onChange={(e) => setFirstName(e.target.value)}
            />
          </div>
          <div className="flex w-full flex-col gap-3">
            <span className="text-xs font-semibold text-light-2">
              Last Name
            </span>
            <Input
              value={lastName}
              className="] h-12 w-full font-semibold text-[#9DA6C0] placeholder:font-semibold"
              placeholder="Doe"
              onChange={(e) => setLastName(e.target.value)}
            />
          </div>
        </div>
        <div className="flex w-full flex-col gap-3">
          <span className="text-xs font-semibold text-light-2">Email</span>
          <Input
            value={email}
            className="h-12 w-full font-semibold text-[#9DA6C0] placeholder:font-semibold"
            placeholder="email@example.com"
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="flex h-fit w-full items-center gap-2 rounded-lg border-2 border-dashed border-light-4 bg-dark-1 p-4">
          <Info className="text-light-3" />
          <span className="text-sm font-semibold text-light-3">
            Payment methods on NicheClear may carry a processing fee.
          </span>
        </div>
        <div className="flex w-full flex-col gap-3">
          <span className="text-xs font-semibold text-light-2">
            You receive
          </span>
          <div className="flex h-fit w-full items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                <Coin className="size-5" />
                <span className="font-bold text-white">{coinAmount}</span>
              </div>
              <span className="text-sm font-semibold text-[#9DA6C0]">
                $ {(coinAmount / rate).toFixed(2)}
              </span>
            </div>
            <Button
              className="h-12 w-fit px-4 text-sm font-bold"
              onClick={() => {
                // Handle the button click
              }}
            >
              Buy {coinAmount} Coins
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CashierCardInfo;
