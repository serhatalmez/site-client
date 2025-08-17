import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react/macro";
import React, { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import CoinIcon from "@/icons/coin.svg";

interface TipModalInputProps {
  handleTip: (userId: string) => void;
  tipAmount: string;
  setTipAmount: (tipAmount: string) => void;
  loading?: boolean;
}

function TipModalInput({
  handleTip,
  tipAmount,
  setTipAmount,
  loading = false,
}: TipModalInputProps) {
  const [playerIdentifer, setPlayerIdentifer] = useState("");

  return (
    <div className="flex flex-col  gap-8">
      <div className="flex flex-col  gap-4">
        <span className="text-sm font-medium text-light-3">
          {" "}
          <Trans id="tip.modal.to">To</Trans>
        </span>

        <Input
          className="h-[42px] bg-dark-4"
          placeholder={i18n._({
            id: "tip.modal.enter_username",
            message: "Enter username or Steam64 ID",
          })}
          value={playerIdentifer}
          onChange={(e) => setPlayerIdentifer(e.target.value)}
        />
      </div>

      <div className="flex flex-col  gap-4">
        <span className="text-sm font-medium text-light-3">
          {" "}
          <Trans id="tip.modal.input_amount">Tip Amount</Trans>
        </span>

        <div className="mb-1 flex h-[42px] w-full items-center gap-1">
          <Input
            className="h-[42px] bg-dark-4"
            placeholder={i18n._({
              id: "tip.modal.enter_amount",
              message: "Enter tip amount",
            })}
            value={tipAmount}
            onChange={(e) => setTipAmount(e.target.value)}
            icon={<CoinIcon className="size-4" />}
            type="number"
          />

          <Button
            className="h-10"
            disabled={!tipAmount}
            variant={"green"}
            onClick={() => handleTip(playerIdentifer)}
            loading={loading}
          >
            <Trans id="tip.modal.send_tip">Send Tip</Trans>
          </Button>
        </div>
      </div>
    </div>
  );
}

export default TipModalInput;
