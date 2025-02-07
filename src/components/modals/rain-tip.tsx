"use client";

import { useMutation } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { useState } from "react";
import toast from "react-hot-toast";

import { EModalType } from "@/features/modal/types";
import { tipRain } from "@/features/rain/domain";
import { useModal } from "@/hooks/useModal";

import { Modal } from "../modal";
import { Button } from "../ui/button";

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
      title={<div className="text-lg font-bold text-white">Rain Tip</div>}
      className="flex !max-w-[460px] p-4"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.2 }}
        className="flex flex-col items-center"
      >
        <div className="flex w-full flex-col gap-3">
          <div className="relative flex flex-col items-start">
            <motion.input
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.15 }}
              type="text"
              id="tipAmount"
              value={tipAmount}
              onChange={handleInputChange}
              inputMode="decimal"
              placeholder="Enter tip amount"
              className="w-full rounded-md bg-gray-light/50 p-2 text-sm"
            />
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.15 }}
            className="text-gray-t/50 px-2 text-sm text-foreground"
          >
            <p>Tip the rain pool to increase the prize pool for everyone!</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.15 }}
            className="w-full"
          >
            <Button
              className="h-10 w-full font-bold uppercase"
              onClick={handleTipSubmit}
              disabled={Number(tipAmount) < 0.01}
            >
              Confirm
            </Button>
          </motion.div>
        </div>
      </motion.div>
    </Modal>
  );
};

export default RainTip;
