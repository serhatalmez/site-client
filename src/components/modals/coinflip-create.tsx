"use client";

import "@/app/coinflip/coinflip.css";

import Image from "next/image";
import { useEffect } from "react";
import { useShallow } from "zustand/react/shallow";

import { BetInput } from "@/components/bet-input";
import { Modal } from "@/components/modal";
import { Button } from "@/components/ui/button";
import { useCoinflipContext } from "@/contexts/CoinflipContext";
import { useAppStore } from "@/features/app/store";
import { ECoinflipSide } from "@/features/coinflip/constants";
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

  const { isOpen, closeModal } = useModal(EModalType.COINFLIP_CREATE);
  const { amount, setAmount, side, setSide, placeBet, setGamesAmount } =
    useCoinflipContext();
  const { serverInfo } = useAppStore();
  useEffect(() => {
    setGamesAmount(1);
  }, [isOpen, setGamesAmount]);
  // const [games, setGames] = useState<number>(0);

  return (
    <Modal
      isOpen={isOpen}
      onClose={closeModal}
      title="Create Coinflip"
      className="size-full !max-w-lg bg-gray-main"
    >
      <div className="flex flex-col gap-3 pb-0.5">
        <div className="flex w-full items-center justify-between gap-3">
          <div
            className={`flex h-32 w-full cursor-pointer items-center justify-center rounded p-1 ${side === ECoinflipSide.YELLOW ? "border border-gold-main" : "bg-gray-secondary shadow-gray"}  relative overflow-hidden `}
            onClick={() => setSide(ECoinflipSide.YELLOW)}
          >
            <Image
              src="https://cdn.csgold.bet/assets/v2/coinflip/gold_320.png"
              width={68.54}
              height={68.54}
              alt="Side"
              className="rounded-full"
            />
          </div>

          <div
            onClick={() => setSide(ECoinflipSide.WHITE)}
            className={`flex h-32 w-full cursor-pointer items-center justify-center overflow-hidden rounded p-1 ${side === ECoinflipSide.WHITE ? "border border-white " : "bg-gray-secondary shadow-gray"} relative`}
          >
            <Image
              src="https://cdn.csgold.bet/assets/v2/coinflip/white_320.png"
              width={68.54}
              height={68.54}
              alt="Side"
              className="rounded-full "
            />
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
            <SelectTrigger variant="secondary">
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
              placeBet();
              closeModal();
            }}
            className="w-3/4"
            requiresAuth
          >
            Create Coinflip
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export { CoinflipCreate };
