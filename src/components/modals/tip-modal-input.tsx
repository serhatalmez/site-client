import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react/macro";
import React, { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import CoinIcon from "@/icons/coin.svg";
import { cn } from "@/lib/utils";
import { Checkbox } from "@headlessui/react";
import { CheckIcon } from "lucide-react";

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
  const [checked, setChecked] = useState(false);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-3">
        <span className="text-xs font-semibold text-light-4">
          <Trans id="tip.modal.player">Player</Trans>
        </span>

        <Input
          className="h-11"
          placeholder={i18n._({
            id: "tip.modal.enter_username",
            message: "Enter username or ID",
          })}
          value={playerIdentifer}
          variant={"tertiary"}
          onChange={(e) => setPlayerIdentifer(e.target.value)}
        />
      </div>

      <div className="flex flex-col gap-3">
        <span className="text-xs font-semibold text-light-4">
          <Trans id="tip.modal.input_amount">Tip Amount</Trans>
        </span>

        <div className="flex w-full items-center gap-2">
          <Input
            className="h-11 text-xs !font-medium"
            placeholder={i18n._({
              id: "tip.modal.enter_amount",
              message: "Enter tip amount",
            })}
            value={tipAmount}
            onChange={(e) => setTipAmount(e.target.value)}
            icon={CoinIcon}
            type="number"
            variant={"tertiary"}
          />
        </div>
        <div className="flex justify-end items-center">
          <Button
            className="h-10 w-fit px-5"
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
