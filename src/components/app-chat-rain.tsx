import { useMutation } from "@tanstack/react-query";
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
import { joinRain, tipRain } from "@/features/rain/domain";
import { useSocket } from "@/hooks/useSocket";

const ChatRain: React.FC = () => {
  const { me, getServerTime } = useAppStore(
    useShallow((state) => ({
      me: state.me,
      getServerTime: state.getServerTime,
    })),
  );
  const [rain, setRain] = useState<IRain>({
    updatedPrize: 0,
    updatedTimer: 0,
    serverSeed: "",
    entries: [],
  });
  const [timeLeft, setTimeLeft] = useState<string>("");
  const [progress, setProgress] = useState<number>(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [tipAmount, setTipAmount] = useState<string>("");
  const [playerJoined, setPlayerJoined] = useState<boolean>(false);
  const [isInfoModalOpen, setIsInfoModalOpen] = useState(false);

  // const { data: rainData } = useQuery({
  //   queryKey: ""
  // })

  const handleNewRain = (rainUpdate: IRain) => {
    setRain(rainUpdate);
  };

  useSocket({
    emit: "chat:rain:getLastInfo",
  });

  useSocket({
    event: "chat:rain:update",
    handler: handleNewRain,
  });

  useEffect(() => {
    if (rain?.entries && rain.entries.length > 0 && !playerJoined && me) {
      if (rain.entries.includes(me.id)) {
        setPlayerJoined(true);
      }
    } else {
      setPlayerJoined(false);
    }
  }, [me, rain]);

  const onJoinRain = useMutation({
    mutationKey: ["JOIN_RAIN"],
    mutationFn: joinRain,
  });

  const onTipRain = useMutation({
    mutationKey: ["TIP_RAIN"],
    mutationFn: tipRain,
  });

  useEffect(() => {
    if (!rain) return;
    const calculateTimeLeft = () => {
      const endDate = new Date(rain.updatedTimer);
      const difference = endDate.getTime() - getServerTime();

      if (difference > 0) {
        const hours = Math.floor(difference / 1000 / 60 / 60);
        const minutes = Math.floor((difference / 1000 / 60) % 60);
        const seconds = Math.floor((difference / 1000) % 60);

        const totalMinutes = 60;
        const remainingMinutes = minutes + seconds / 60;
        const progress = (remainingMinutes / totalMinutes) * 100;

        let timeString;

        if (hours > 0) {
          timeString = `${hours < 10 ? "0" : ""}${hours}:${minutes < 10 ? "0" : ""}${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
        } else {
          timeString = `${minutes < 10 ? "0" : ""}${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
        }

        return {
          timeString,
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
  }, [getServerTime, rain?.updatedTimer]);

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
      onTipRain.mutate(amount);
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
    <div className="fixed top-16 z-20 flex h-20 w-[260px] items-center justify-between overflow-hidden rounded-xl border border-gray-secondary bg-dark-secondary shadow-inner-sm">
      <div className="ml-2 flex items-center gap-2">
        <button
          className="relative flex items-center justify-center"
          aria-label="Rain Prize Pool Info"
          onClick={() => setIsInfoModalOpen(true)}
        >
          <Icons.Coin className="size-10" />
          <span className="absolute inset-0 flex items-center justify-center text-xl font-bold text-gray-b opacity-0 transition-opacity hover:opacity-70">
            ?
          </span>
        </button>
        <span className="flex flex-col">
          <span className="text-lg text-white">
            {" "}
            {rain?.updatedPrize ? (
              <BetAnimatedNumber value={rain.updatedPrize} />
            ) : (
              "Waiting.."
            )}
          </span>
          <div className="-mt-1 flex items-center gap-1 text-xs text-foreground">
            <Icons.Clock className="size-3" /> {timeLeft}
          </div>
        </span>
      </div>
      <div className="mr-2 flex items-center gap-2">
        <Button
          variant="secondary"
          className="size-8"
          onClick={handleTipClick}
          {...(!me && { disabled: true })}
        >
          <Icons.TipRain />
        </Button>
        <Button
          className="h-8 w-[60px]"
          onClick={() => onJoinRain.mutate()}
          {...(!me && { disabled: true })}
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
        title={<div className="text-lg font-bold text-white">Rain Tip</div>}
        className="flex !max-w-[460px] p-2"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
          className="flex flex-col items-center"
        >
          <div className="flex flex-col gap-3">
            <div className="relative flex flex-col items-start">
              {tipAmount && (
                <motion.label
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.15 }}
                  htmlFor="tipAmount"
                  className="absolute -top-4 w-[200px] text-xs uppercase text-white/50"
                >
                  Enter tip amount:
                </motion.label>
              )}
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
                className="w-full rounded-md bg-gray-light/50 p-2"
              />
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.15 }}
              className="text-gray-t/50 px-2"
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
      <Modal
        isOpen={isInfoModalOpen}
        onClose={() => setIsInfoModalOpen(false)}
        title={
          <div className="w-full border-b border-gray-main pb-4">
            <div className="flex h-8 w-full items-center gap-2">
              <Icons.Coin className="size-4 text-gold-main" />
              <span className="text-sm font-normal text-white">
                Rain Entry Tiers
              </span>
            </div>
          </div>
        }
        className="!h-[380px] !min-h-0 !w-[440px] overflow-hidden rounded-lg border border-gray-main bg-gray-main"
      >
        <div className="flex size-full flex-col px-3 pb-3 pt-4">
          <div className="flex h-10 w-full flex-col gap-4">
            {/* Tiers Section */}
            <div className="flex flex-col gap-3">
              {/* Base Tier */}
              <div className="flex h-10 w-full items-center justify-between rounded-md border border-gray-b bg-gray-secondary p-3">
                <span className="text-gray-t text-xs font-normal">
                  0 deposited
                </span>
                <div className="flex items-center gap-2">
                  <Icons.Clock className="size-3.5 text-gold-main" />
                  <span className="text-xs font-normal text-gold-main">
                    1 rain per 24 hrs
                  </span>
                </div>
              </div>

              {/* Tier 2 */}
              <div className="flex h-10 w-full items-center justify-between rounded-md border border-gray-b bg-gray-secondary p-3">
                <span className="text-gray-t text-xs font-normal">
                  0 - 30 deposited
                </span>
                <div className="flex items-center gap-2">
                  <Icons.Clock className="size-3.5 text-gold-main" />
                  <span className="text-xs font-normal text-gold-main">
                    2 rains per 24 hrs
                  </span>
                </div>
              </div>

              {/* Tier 3 */}
              <div className="flex h-10 w-full items-center justify-between rounded-md border border-gray-b bg-gray-secondary p-3">
                <span className="text-gray-t text-xs font-normal">
                  30 - 100 deposited
                </span>
                <div className="flex items-center gap-2">
                  <Icons.Clock className="size-3.5 text-gold-main" />
                  <span className="text-xs font-normal text-gold-main">
                    3 rains per 24 hrs
                  </span>
                </div>
              </div>

              {/* Tier 4 */}
              <div className="flex h-10 w-full items-center justify-between rounded-md border border-gray-b bg-gray-secondary p-3">
                <span className="text-gray-t text-xs font-normal">
                  Over 100 deposited
                </span>
                <div className="flex items-center gap-2">
                  <Icons.Clock className="size-3.5 text-gold-main" />
                  <span className="text-xs font-normal text-gold-main">
                    Min 4 rains per 24 hrs
                  </span>
                </div>
              </div>
            </div>

            {/* Bonus Info */}
            <div className="mt-2 flex flex-col gap-2 rounded-md border border-gray-secondary bg-dark-secondary p-3">
              <span className="text-gray-t text-xs font-normal">
                Each additional 100 deposited = +1 entry
              </span>
              <div className="flex items-center gap-2">
                <Icons.Info className="size-3.5 text-gold-main" />
                <span className="text-xs font-normal text-white">
                  Examples: 500 = 5 entries, 600 = 6 entries
                </span>
              </div>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export { ChatRain };
