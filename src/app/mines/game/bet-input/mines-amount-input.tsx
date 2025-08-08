import { Trans } from "@lingui/react/macro";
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
    <div className="mt-1 flex w-full flex-col gap-3 md:mt-3">
      <p className="relative flex w-full justify-start text-sm font-medium text-light-2">
        <Trans id="mines.number_of_mines">Number of Mines</Trans>
      </p>

      <div className="relative bottom-0 flex w-full items-center justify-between gap-2  rounded-lg bg-dark-2 px-4 py-1.5 md:py-3">
        <div className="flex items-center gap-2">
          <MinesIcon className="size-[18px] text-red-2" />
          <input
            type="number"
            value={amount}
            className="text-start text-sm font-medium text-light-2"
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
        <div className="flex items-center">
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

      <div className="-mt-2 grid h-[34px] w-full grid-cols-6 gap-2">
        {[1, 3, 5, 10, 16, 24].map((betAmount, index) => (
          <Button
            key={index}
            variant="secondary"
            size="sm-icon"
            className={cn(
              "w-full rounded-lg bg-dark-2 text-light-4",
              amount === betAmount && "bg-dark-1",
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
