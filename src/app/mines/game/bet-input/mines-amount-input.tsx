import { ChevronDown, ChevronUp } from "lucide-react";
import React from "react";

import { Button } from "@/components/ui/button";
import MinesIcon from "@/icons/mines.svg";
import { cn } from "@/lib/utils";

function MinesAmountInput({
  amount,
  updateAmount,
  disabled = false,
}: {
  amount: number;
  updateAmount: (amount: number) => void;
  disabled: boolean;
}) {
  return (
    <div className="flex w-full flex-col gap-1">
      <div className="relative flex w-full items-center justify-between gap-3 rounded-t-lg bg-dark-1 px-4 py-1.5 md:py-3">
        <div className="flex items-center gap-3">
          <MinesIcon className="size-4 text-red-2" />
          <input
            type="number"
            value={amount}
            className="text-start text-sm font-semibold text-light-1 placeholder:text-light-4 disabled:cursor-not-allowed disabled:opacity-50"
            placeholder="0"
            min="0"
            max="24"
            onChange={(e) => {
              const newAmount = parseInt(e.target.value, 10);

              if (newAmount < 0 || newAmount > 99) {
                return;
              }

              updateAmount(newAmount);
            }}
            disabled={disabled}
          />
        </div>
        <div className="flex items-center gap-1.5">
          <Button
            variant="ghost"
            size="sm-icon"
            onClick={() => {
              updateAmount(amount !== 0 ? amount - 1 : 0);
            }}
            disabled={amount === 0 || disabled}
          >
            <ChevronDown />
          </Button>

          <Button
            variant="ghost"
            size="sm-icon"
            onClick={() => {
              updateAmount(amount + 1);
            }}
            disabled={amount === 24 || disabled}
          >
            <ChevronUp />
          </Button>
        </div>
      </div>

      <div className="grid w-full grid-cols-6 gap-1">
        {[1, 3, 5, 10, 16, 24].map((betAmount, index) => (
          <Button
            key={index}
            variant="secondary"
            size="sm-icon"
            className={cn(
              "w-full rounded-none bg-dark-1 text-light-3 font-bold",
              amount === betAmount && "bg-light-1 text-black",
              index === 0 && "rounded-bl-lg",
              index === 5 && "rounded-br-lg",
            )}
            disabled={disabled}
            onClick={() => updateAmount(betAmount)}
          >
            {betAmount}
          </Button>
        ))}
      </div>
    </div>
  );
}
export default MinesAmountInput;
