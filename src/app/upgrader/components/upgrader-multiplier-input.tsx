import { i18n } from "@lingui/core";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import XIcon from "@/icons/x.svg";

const UpgradeMultiplierInput = ({
  multiplier,
  setOdds,
  disabled = false,
}: {
  multiplier: number;
  setOdds: (value: number) => void;
  disabled?: boolean;
}) => {
  return (
    <div className="flex h-12 w-full items-center justify-center gap-2 rounded-lg border border-dark-1 bg-dark-1 p-2">
      <div className="flex w-full min-w-16 items-center gap-2 pl-2">
        <XIcon className="size-4 text-yellow-2" />
        <Input
          type="number"
          className="flex w-full items-center justify-center rounded-lg bg-dark-1 bg-transparent pl-0 text-white placeholder:text-light-4"
          placeholder={i18n._({ id: "multiplier", message: "Multiplier" })}
          value={multiplier > 0 ? multiplier.toFixed(2) : ""}
          variant={"transparent"}
          disabled={true}
        />
      </div>

      <div className="flex items-center gap-2 max-md:pr-px">
        <div className="flex gap-2 max-md:hidden">
          {[50, 20].map((amount) => (
            <Button
              className="h-9 w-8 max-[1728px]:w-8"
              key={amount.toString()}
              variant="ghost"
              disabled={disabled}
              onClick={() => {
                setOdds(amount / 100);
              }}
            >
              <span>{amount}%</span>
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UpgradeMultiplierInput;
