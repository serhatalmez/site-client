"use client";

import "@/app/coinflip/coinflip.css";

import Image from "next/image";
import { useShallow } from "zustand/react/shallow";

import { BetInput } from "@/components/bet-input";
import { Modal } from "@/components/modal";
import { Button } from "@/components/ui/button";
import { useCoinflipContext } from "@/contexts/CoinflipContext";
import { useAppStore } from "@/features/app/store";
import { ECoinflipSide } from "@/features/coinflip/constants";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";

const CoinflipCreate = () => {
  const { isSiteLoading } = useAppStore(
    useShallow((state) => ({ isSiteLoading: state.isSiteLoading })),
  );

  const { isOpen, closeModal } = useModal(EModalType.COINFLIP_CREATE);
  const { amount, setAmount, side, setSide, placeBet } = useCoinflipContext();

  return (
    <Modal
      isOpen={isOpen}
      onClose={closeModal}
      title={
        <div className="text-lg font-bold text-white">Create Coinflip</div>
      }
      className="size-full !max-w-[540px] !p-3"
    >
      <div className="w-full">
        <div className="mb-3 h-px w-full bg-gradient-to-r from-gray-light to-transparent"></div>

        <BetInput
          type="inside-label"
          disableExtraButtons={true}
          betAmount={amount}
          onBetAmountChange={setAmount}
          className="w-full justify-between"
          inputClassName="w-3/4"
        />
      </div>
      <div className="mt-3 flex h-[141px] w-full justify-between rounded-xl border border-gray-secondary bg-dark-secondary p-3">
        <div
          className={`flex h-[117px] w-[223px] items-center justify-center rounded-lg ${side === ECoinflipSide.YELLOW ? "border border-gold-main" : ""} bg-gradient-to-b from-dark-main to-dark-secondary`}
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
          className={`flex h-[117px] w-[223px] items-center justify-center rounded-lg ${side === ECoinflipSide.WHITE ? "border border-white" : ""} bg-gradient-to-b from-dark-main to-dark-secondary`}
        >
          <Image
            src="https://cdn.csgold.bet/assets/v2/coinflip/white_320.png"
            width={68.54}
            height={68.54}
            alt="Side"
            className="rounded-full"
          />
        </div>
      </div>

      <div className="flex w-full justify-center align-middle">
        <Button
          // onClick={placeBet}
          variant={isSiteLoading ? "skeleton" : "gold"}
          onClick={() => {
            placeBet();
            closeModal();
          }}
          className="mt-4 w-full"
        >
          Create Coinflip
        </Button>
      </div>
    </Modal>
  );
};

export { CoinflipCreate };
