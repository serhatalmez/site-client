"use client";

import "@/app/coinflip/coinflip.css";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { BetInput } from "@/components/bet-input";
import { Modal } from "@/components/modal";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/features/app/store";
import { ECoinflipMode, ECoinflipSide } from "@/features/coinflip/constants";
import { createCoinflip } from "@/features/coinflip/domain";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";

const gameAmountOptions = [1, 2, 3, 5, 10];

const CoinflipCreate = () => {
  const { isSiteLoading } = useAppStore(
    useShallow((state) => ({ isSiteLoading: state.isSiteLoading })),
  );

  const [mode, setMode] = useState<ECoinflipMode>(ECoinflipMode.NORMAL);
  const [side, setSide] = useState<ECoinflipSide>(ECoinflipSide.YELLOW);
  const [gamesAmount, setGamesAmount] = useState<number>(1);
  const [isPrivate, setIsPrivate] = useState(false);
  const [amount, setAmount] = useState(0);

  const { isOpen, closeModal } = useModal(EModalType.COINFLIP_CREATE);

  const { serverInfo } = useAppStore();

  useEffect(() => {
    setGamesAmount(1);
  }, [isOpen, setGamesAmount]);

  const handleBet = async () => {
    const res = await createCoinflip({
      amount,
      isPrivate,
      side,
      gamesAmount,
      mode: ECoinflipMode.NORMAL,
    });
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={closeModal}
      title={
        <div className="text-lg font-bold text-white">Create Coinflip</div>
      }
      className="size-full !max-w-lg bg-gray-main"
    >
      <div className="flex flex-col gap-3">
        <div className="flex w-full items-center justify-between gap-3">
          <div
            className={`flex h-32 w-full cursor-pointer items-center justify-center rounded p-1 ${side === ECoinflipSide.YELLOW ? "border border-gold-main" : "bg-dark-secondary shadow-dark-secondary-box"}  relative overflow-hidden `}
            onClick={() => setSide(ECoinflipSide.YELLOW)}
          >
            <Image
              src="https://cdn.csgold.bet/assets/v2/coinflip/gold_320.png"
              width={68.54}
              height={68.54}
              alt="Side"
              className="rounded-full"
            />
            {side === ECoinflipSide.YELLOW && (
              <div className="absolute inset-x-0 bottom-0 h-3 bg-gold-main opacity-50 blur-xl"></div>
            )}
          </div>

          <div
            onClick={() => setSide(ECoinflipSide.WHITE)}
            className={`flex h-32 w-full cursor-pointer items-center justify-center overflow-hidden rounded p-1 ${side === ECoinflipSide.WHITE ? "border border-white " : "bg-dark-secondary shadow-dark-secondary-box"} relative`}
          >
            <Image
              src="https://cdn.csgold.bet/assets/v2/coinflip/white_320.png"
              width={68.54}
              height={68.54}
              alt="Side"
              className="rounded-full "
            />
            {side === ECoinflipSide.WHITE && (
              <div className="absolute inset-x-0 bottom-0 h-3 bg-white opacity-50 blur-xl"></div>
            )}
          </div>
        </div>

        <div className="flex w-full items-center gap-3">
          {/* <div className="w-full h-px mb-3 bg-gradient-to-r from-gray-light to-transparent"></div> */}

          <BetInput
            type="inside-label"
            disableExtraButtons={true}
            betAmount={amount}
            onBetAmountChange={setAmount}
            className="w-full justify-between"
            inputClassName="w-3/4"
            maxAmount={serverInfo?.maxBet.COINFLIP.USER ?? 1000}
            minAmount={serverInfo?.minBet.COINFLIP}
          />
        </div>

        <div className="flex items-center gap-4">
          <Select onValueChange={(value) => setGamesAmount(Number(value))}>
            <SelectTrigger className="h-full w-1/4">
              <SelectValue placeholder="1 Game" />
            </SelectTrigger>
            <SelectContent>
              {gameAmountOptions.map((amount) => (
                <SelectItem key={amount} value={amount.toString()}>
                  {amount} {amount === 1 ? "Game" : "Games"}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button
            // onClick={placeBet}
            onClick={() => {
              handleBet();

              closeModal();
            }}
            className="w-3/4"
          >
            Create Coinflip
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export { CoinflipCreate };
