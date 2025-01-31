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
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";

import { Divider } from "../ui/divider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { createCoinflip } from "@/features/coinflip/domain";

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

    console.log(res);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={closeModal}
      title={
        <div className="text-lg font-bold text-white">Create Coinflip</div>
      }
      className="size-full !max-w-[540px] bg-gray-main"
    >
      <div className="flex flex-col p-3">
        <div className="flex items-center w-full gap-3 mt-2 ">
          {/* <div className="w-full h-px mb-3 bg-gradient-to-r from-gray-light to-transparent"></div> */}
          <BetInput
            type="inside-label"
            disableExtraButtons={true}
            betAmount={amount}
            onBetAmountChange={setAmount}
            className="justify-between w-full"
            inputClassName="w-3/4"
            maxAmount={serverInfo?.maxBet.COINFLIP.USER ?? 1000}
            minAmount={serverInfo?.minBet.COINFLIP}
          />
        </div>

        <div className="flex items-center gap-4 mt-3">
          <div className=" flex h-[48px] w-full max-w-[120px] items-center justify-between rounded-xl border border-gray-secondary bg-dark-main px-1">
            <div
              className={`flex size-10 cursor-pointer items-center justify-center rounded-lg p-1 ${side === ECoinflipSide.YELLOW ? "border border-gold-main" : ""}  relative overflow-hidden `}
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
                <div className="absolute inset-x-0 bottom-0 h-3 opacity-50 bg-gold-main blur-xl"></div>
              )}
            </div>
            <Divider
              className=" [&>div:nth-child(1)]:bg-[#2B2E36]  [&>div:nth-child(2)]:bg-[#484D5B]  [&>div:nth-child(3)]:bg-[#2B2E36]"
              size={"sm"}
            />
            <div
              onClick={() => setSide(ECoinflipSide.WHITE)}
              className={`flex size-10 cursor-pointer items-center justify-center overflow-hidden rounded-lg p-1 ${side === ECoinflipSide.WHITE ? "border border-white " : ""} relative`}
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

          <Select onValueChange={(value) => setGamesAmount(Number(value))}>
            <SelectTrigger className="h-[42px] w-full border  bg-gray-secondary text-xs font-normal text-white shadow-lb-entries">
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
            variant={isSiteLoading ? "skeleton" : "gold"}
            onClick={() => {
              handleBet();

              closeModal();
            }}
            className="w-full"
          >
            Create Coinflip
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export { CoinflipCreate };
