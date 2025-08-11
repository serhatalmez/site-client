import { Trans } from "@lingui/react/macro";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import XIcon from "@/icons/x.svg";

const amountToString = {
  2: "50%",
  5: "20%",
  10: "10%",
};

const UpgradeMultiplierInput = ({
  multiplier,
  setMultiplier,
  disabled = false,
}: {
  multiplier: number;
  setMultiplier: (value: number) => void;
  disabled?: boolean;
}) => {
  return (
    <div className="flex w-full items-center justify-center gap-2 rounded-lg border border-dark-1 bg-dark-1 p-2">
      <div className="flex w-full items-center gap-2 pl-2">
        <XIcon className="size-[18px] text-yellow-2" />
        <Input
          type="number"
          className="flex w-full items-center justify-center rounded-lg bg-dark-1 bg-transparent pl-0 text-white placeholder:text-light-4"
          placeholder={<Trans id="multiplier">Multiplier</Trans>}
          value={multiplier > 0 ? multiplier.toFixed(2) : ""}
          variant={"transparent"}
          disabled={true}
        />
      </div>

      <div className="flex items-center gap-2 max-md:pr-px">
        <div className="flex gap-2 max-md:hidden">
          {[2, 5, 10].map((amount) => (
            <Button
              className="h-9 w-12"
              key={amount.toString()}
              variant="ghost"
              disabled={disabled}
              onClick={() => {
                setMultiplier(amount);
              }}
            >
              <span>
                {amountToString[amount as keyof typeof amountToString]}
              </span>
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UpgradeMultiplierInput;
