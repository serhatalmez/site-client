"use client";

import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { useMutation } from "@tanstack/react-query";
import { useCallback, useState } from "react";
import toast from "react-hot-toast";

import { EModalType } from "@/features/modal/types";
import { tipRain } from "@/features/rain/domain";
import { useModal } from "@/hooks/useModal";
import Coin from "@/icons/coin.svg";
import TipIcon from "@/icons/tip-rain.svg";

import { Modal } from "../modal";
import { Button } from "../ui/button";
import { Input } from "../ui/input";

// Constants
const MIN_TIP_AMOUNT = 0.01;
const DECIMAL_REGEX = /^\d*\.?\d*$/;

const RainTip = () => {
  const { isOpen, closeModal } = useModal(EModalType.RAIN_TIP);
  const [tipAmount, setTipAmount] = useState("");

  const onTipRain = useMutation({
    mutationFn: tipRain,
    mutationKey: ["TIP_RAIN"],
    onSuccess: () => {
      closeModal();
      setTipAmount("");
    },
  });

  const handleTipSubmit = useCallback(() => {
    const amount = parseFloat(tipAmount);

    if (isNaN(amount) || amount < MIN_TIP_AMOUNT) {
      toast.error(
        <Trans
          id="tip.invalid.amount"
          message="Minimum tip amount is {min}"
          values={{ min: MIN_TIP_AMOUNT }}
        />,
      );
      return;
    }

    onTipRain.mutate(amount);
  }, [tipAmount, onTipRain]);

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const { value } = e.target;
      if (value === "" || DECIMAL_REGEX.test(value)) {
        setTipAmount(value);
      }
    },
    [],
  );

  const tipAmountNum = parseFloat(tipAmount) || 0;
  const isValidAmount = tipAmountNum >= MIN_TIP_AMOUNT;
  const isDisabled = !isValidAmount || onTipRain.isPending;

  return (
    <Modal
      isOpen={isOpen}
      onClose={closeModal}
      titleIcon={TipIcon}
      title={<Trans id="tip.title" message="Rain Tip" />}
      className="md:w-96"
    >
      <div className="flex w-full flex-col gap-4">
        <Input
          type="text"
          id="tipAmount"
          icon={<Coin className="size-4 text-yellow-2" />}
          value={tipAmount}
          onChange={handleInputChange}
          label={i18n._({
            id: "tip.amount",
            message: "Tip Amount",
          })}
          inputMode="decimal"
          placeholder={i18n._({
            id: "tip.amount.placeholder",
            message: "Enter amount",
          })}
          inputSize="lg"
          autoFocus
        />

        <Button
          variant="flat"
          onClick={handleTipSubmit}
          disabled={isDisabled}
          loading={onTipRain.isPending}
          size="lg"
        >
          <Trans id="confirm.tip" message="Confirm Tip" />
        </Button>
      </div>
    </Modal>
  );
};
export default RainTip;
