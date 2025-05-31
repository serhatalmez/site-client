import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import React from "react";
import { ChevronDown, ChevronUp, Minus, Plus } from "lucide-react";
import MinesIcon from "@/icons/mines.svg";

function MinesAmountInput({
  amount,
  updateAmount,
}: {
  amount: number;
  updateAmount: (amount: number) => void;
}) {
  return (
    <div className="flex flex-col w-full gap-3 mt-3">
      <p className="relative ml-1 w-full flex text-sm text-light-2 justify-start ">
        Number of Mines
      </p>

      <div className="relative bottom-0 flex h-[58px] w-full items-center justify-between gap-2  py-3 px-4 bg-dark-2 rounded-lg">
        <div className="flex items-center gap-2">
          <MinesIcon className="h-6 w-6 text-red-2" />
          <input
            type="number"
            value={amount}
            className=" text-start text-light-2"
            placeholder="0"
            min="0"
            max="25"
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

      <div className="grid grid-cols-6 gap-2 w-full h-[34px] -mt-2">
        {[1, 3, 5, 10, 16, 24].map((amount) => (
          <Button
            key={amount}
            variant="secondary"
            size="sm-icon"
            className="w-full bg-dark-2 rounded-lg text-light-4"
            onClick={() => updateAmount(amount)}
          >
            {amount}
          </Button>
        ))}
      </div>

          <Button
            key={amount}
            variant="default"
            size="sm-icon"
            className="w-full rounded-lg h-[42px]"
          >
            Place Bet
          </Button>

    </div>
  );
}
export default MinesAmountInput;
