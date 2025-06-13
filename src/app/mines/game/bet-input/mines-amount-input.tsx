import { ChevronDown, ChevronUp } from "lucide-react";
import React from "react";

import { Button } from "@/components/ui/button";
import MinesIcon from "@/icons/mines.svg";
import { cn } from "@/lib/utils";

function MinesAmountInput({
  amount,
  updateAmount,
}: {
  amount: number;
  updateAmount: (amount: number) => void;
}) {
  const betOptions = [1, 3, 5, 10, 16, 24];

  return (
    <div className="mt-3 flex w-full flex-col gap-3">
      <p className="relative ml-1 flex w-full justify-start text-sm text-light-2 ">
        Number of Mines
      </p>

      <div className="relative bottom-0 flex h-[58px] w-full items-center justify-between gap-2  rounded-lg bg-dark-2 px-4 py-3">
        <div className="flex items-center gap-2">
          <MinesIcon className="size-6 text-red-2" />
          <input
            type="number"
            value={amount}
            className=" text-start text-light-2"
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
          />
        </div>
        <div className="flex items-center">
          <Button
            variant="ghost"
            size="sm-icon"
            onClick={() => {
              updateAmount(amount !== 0 ? amount - 1 : 0);
            }}
          >
            <ChevronDown />
          </Button>

          <Button
            variant="ghost"
            size="sm-icon"
            onClick={() => {
              updateAmount(amount + 1);
            }}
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
