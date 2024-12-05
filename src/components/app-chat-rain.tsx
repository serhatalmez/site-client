import { motion } from "framer-motion";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useShallow } from "zustand/react/shallow";

import { BetAnimatedNumber } from "@/components/bet-animated-number";
import { Modal } from "@/components/modal";
import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";
import type { IRain } from "@/contexts/RainContext/types";
import { useAppStore } from "@/features/app/store";

interface ChatRainProps {
  rain: IRain;
  onJoinRain: () => void;
  onTipRain: (amount: number) => void;
}

const ChatRain: React.FC<ChatRainProps> = ({ rain, onJoinRain, onTipRain }) => {
  const { me, getServerTime } = useAppStore(
    useShallow((state) => ({
      me: state.me,
      getServerTime: state.getServerTime,
    })),
  );
  const [timeLeft, setTimeLeft] = useState<string>("");
  const [progress, setProgress] = useState<number>(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [tipAmount, setTipAmount] = useState<string>("");
  const [playerJoined, setPlayerJoined] = useState<boolean>(false);

  useEffect(() => {
    if (rain.entries && rain.entries.length > 0 && !playerJoined && me) {
      if (rain.entries.includes(me.id)) {
        setPlayerJoined(true);
      }
    } else {
      setPlayerJoined(false);
    }
  }, [me, rain]);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const endDate = new Date(rain.updatedTimer);
      const difference = endDate.getTime() - getServerTime();

      if (difference > 0) {
        const minutes = Math.floor((difference / 1000 / 60) % 60);
        const seconds = Math.floor((difference / 1000) % 60);

        const totalMinutes = 60;
        const remainingMinutes = minutes + seconds / 60;
        const progress = (remainingMinutes / totalMinutes) * 100;

        return {
          timeString: `${minutes < 10 ? "0" : ""}${minutes}:${seconds < 10 ? "0" : ""}${seconds}`,
          progress,
        };
      }

      return {
        timeString: "00:00",
        progress: 100,
      };
    };

    const timer = setInterval(() => {
      const time = calculateTimeLeft();

      setTimeLeft(time.timeString);
      setProgress(time.progress);
    }, 1000);

    return () => clearInterval(timer);
  }, [getServerTime, rain.updatedTimer]);

  const handleTipClick = () => {
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setTipAmount("0");
  };

  const handleTipSubmit = () => {
    const amount = parseFloat(tipAmount);
    if (!isNaN(amount) && amount > 0) {
      onTipRain(amount);
      handleModalClose();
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

  useEffect(() => {
    if (isModalOpen) {
      setTipAmount("");
    }
  }, [isModalOpen]);

  return (
    <div className="fixed top-16 z-10 flex h-20 w-[260px] items-center justify-between overflow-hidden rounded-xl border border-gray-17 bg-gray-secondary/85 backdrop-blur-md">
      <div className="ml-2 flex items-center gap-2">
        <Icons.Coin className="size-10" />
        <span className="flex flex-col font-normal">
          <span className="text-lg text-white">
            {" "}
            {rain.updatedPrize ? (
              <BetAnimatedNumber value={rain.updatedPrize} />
            ) : (
              "Waiting.."
            )}
          </span>
          <div className="flex items-center gap-1 text-xs text-white/50">
            <Icons.Clock className="size-3" /> {timeLeft}
          </div>
        </span>
      </div>
      <div className="mr-2 flex items-center gap-2">
        <Button variant="secondary" className="size-8" onClick={handleTipClick}>
          <Icons.TipRain />
        </Button>
        <Button
          variant="spriteSecondary"
          shadows="gold"
          className="h-8 w-[60px]"
          onClick={onJoinRain}
        >
          {playerJoined ? "Joined" : "Join"}
        </Button>
      </div>
      <span
        className="absolute bottom-0 h-[2px] w-full bg-primary"
        style={{ width: `${progress}%` }}
      ></span>
      <Modal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        title="Rain Tip"
        className="flex w-full !max-w-[512px]"
      >
        <div className="flex flex-col items-center pb-8 pt-4">
          <div className="flex flex-col gap-3">
            <div className="relative flex flex-col items-start">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                key={`${tipAmount.length < 1}-tipAmount`}
              >
                {tipAmount && (
                  <label
                    htmlFor="tipAmount"
                    className="absolute -top-4 w-[200px] text-xs uppercase text-white/50"
                  >
                    Enter tip amount:
                  </label>
                )}
              </motion.div>
              <input
                type="text"
                id="tipAmount"
                value={tipAmount}
                onChange={handleInputChange}
                inputMode="decimal"
                placeholder="Enter tip amount"
                className="w-full rounded-md bg-gray-light/50 p-2"
              />
            </div>
            <div className="px-2 text-gray-t/50">
              <p>Tip the rain pool to increase the prize pool for everyone!</p>
            </div>
            <div className="w-full">
              <Button
                shadows="gold"
                className="h-10 w-full font-bold uppercase"
                onClick={handleTipSubmit}
              >
                Confirm
              </Button>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export { ChatRain };
