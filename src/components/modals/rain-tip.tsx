"use client";

import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import toast from "react-hot-toast";

import { EModalType } from "@/features/modal/types";
import { tipRain } from "@/features/rain/domain";
import { useModal } from "@/hooks/useModal";
import Coin from "@/icons/coin.svg";
import TipIcon from "@/icons/tip-rain.svg";

import { Modal } from "../modal";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
const RainTip = () => {
  const { isOpen, closeModal } = useModal(EModalType.RAIN_TIP);
  const [tipAmount, setTipAmount] = useState<string>("");

  const onTipRain = useMutation({
    mutationFn: tipRain,
    mutationKey: ["TIP_RAIN"],
  });

  const handleTipSubmit = () => {
    const amount = parseFloat(tipAmount);
    if (!isNaN(amount) && amount > 0) {
      onTipRain.mutate(amount);
      closeModal();
    } else {
      toast.error("Invalid tip amount");
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    if (value === "" || /^\d*\.?\d*$/.test(value)) {
      setTipAmount(value);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={closeModal}
      titleIcon={<TipIcon className="text-light-3" />}
      title={<Trans id="tip.title" message="Rain Tip" />}
      className="flex"
    >
      <div className="flex flex-col items-center">
        <div className="flex w-full flex-col gap-4">
          <div className="text-xs font-semibold text-light-4">
            <Trans
              id="tip.description"
              message="Tip the rain pool to increase the prize pool for everyone!"
            />
          </div>

          <div className="relative flex w-full items-center justify-between gap-2">
            <Input
              icon={Coin}
              type="text"
              id="tipAmount"
              value={tipAmount}
              onChange={handleInputChange}
              inputMode="decimal"
              placeholder={i18n._({
                id: "tip.amount",
              })}
              inputSize={"lg"}
              variant={"tertiary"}
            />
            <div>
              <Button
                className="mb-0.5 h-10 w-full font-bold"
                onClick={handleTipSubmit}
                disabled={Number(tipAmount) < 0.01}
              >
                <Trans id="confirm.tip" message="Confirm Tip" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};
export default RainTip;
