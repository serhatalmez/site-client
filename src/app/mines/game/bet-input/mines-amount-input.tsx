import { ChevronDown, ChevronUp } from "lucide-react";
import React from "react";

import { Button } from "@/components/ui/button";
import MinesIcon from "@/icons/mines.svg";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";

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
    <div className="flex w-full flex-col gap-0.5">
      <Input
        icon={MinesIcon}
        iconClassName="text-red-2"
        className="rounded-b-none"
        inputSize={"xl"}
        value={amount}
        variant="tertiary"
        onChange={(e) => {
          const newAmount = parseInt(e.target.value, 10);

          if (newAmount < 0 || newAmount > 99) {
            return;
          }

          updateAmount(newAmount);
        }}
        disabled={disabled}
        max="24"
        min="0"
        placeholder="0"
        right={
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
        }
      />

      <div className="grid w-full grid-cols-6 gap-0.5">
        {[1, 3, 5, 10, 16, 24].map((betAmount, index) => (
          <Button
            key={index}
            size="sm-icon"
            variant="ghost"
            className={cn(
              "w-full rounded-none bg-dark-2 font-bold text-light-3 text-xs",
              amount === betAmount && "bg-dark-3 text-light-1",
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
