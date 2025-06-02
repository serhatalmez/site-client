import React from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import CoinIcon from "@/icons/coin.svg";

interface TipModalInputProps {
  handleTip: () => void;
  playerIdOrUid: string;
  setPlayerIdOrUid: (playerIdOrUid: string) => void;
  tipAmount: string;
  setTipAmount: (tipAmount: string) => void;
}

function TipModalInput({
  handleTip,
  playerIdOrUid,
  setPlayerIdOrUid,
  tipAmount,
  setTipAmount,
}: TipModalInputProps) {
  return (
    <div className="flex flex-col  gap-8">
      <div className="flex flex-col  gap-4">
        <span className="text-sm font-medium text-light-3">To</span>

        <Input
          className="h-[42px] bg-dark-4"
          placeholder="Enter username or Steam64 ID"
          value={playerIdOrUid}
          onChange={(e) => setPlayerIdOrUid(e.target.value)}
        />
      </div>

      <div className="flex flex-col  gap-4">
        <span className="text-sm font-medium text-light-3">Tip Amount</span>

        <div className="mb-1 flex h-[42px] w-full items-center gap-1">
          <Input
            className="h-[42px] bg-dark-4"
            placeholder={`Enter tip amount`}
            value={tipAmount}
            onChange={(e) => setTipAmount(e.target.value)}
            icon={<CoinIcon className="size-4" />}
          />

          <Button
            className="h-10"
            disabled={!tipAmount}
            variant={"green"}
            onClick={handleTip}
          >
            Send Tip
          </Button>
        </div>
      </div>
    </div>
  );
}

export default TipModalInput;
