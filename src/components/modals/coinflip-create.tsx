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
import { useModalStore } from "@/features/modal/store";
import { EModalType } from "@/features/modal/types";

const CoinflipCreate = () => {
  const { isSiteLoading } = useAppStore(
    useShallow((state) => ({ isSiteLoading: state.isSiteLoading })),
  );

  const { openedModals, toggleModal } = useModalStore(
    useShallow((state) => ({
      openedModals: state.openedModals,
      toggleModal: state.toggleModal,
    })),
  );
  const { amount, setAmount, side, setSide, placeBet } = useCoinflipContext();

  return (
    <Modal
      isOpen={openedModals.COINFLIP_CREATE === true}
      onClose={() => toggleModal(EModalType.COINFLIP_CREATE, "close")}
      title={
        <div className="text-lg font-bold text-white">Create Coinflip</div>
      }
      className="size-full !max-w-[540px] !p-6"
    >
      <div className="mt-6 w-full">
        <div className="mb-6 h-px w-full bg-gradient-to-r from-gray-light to-transparent"></div>

        <BetInput
          type="inside-label"
          disableExtraButtons={true}
          betAmount={amount}
          onBetAmountChange={setAmount}
          className="w-full justify-between"
          inputClassName="w-3/4"
        />
      </div>
      <div className="mt-[18px] flex h-[141px] w-full justify-between rounded-xl border border-gray-17 bg-dark-secondary p-3">
        <div
          className={`flex h-[117px] w-[223px] items-center justify-center rounded-lg ${side === ECoinflipSide.YELLOW ? "border border-gold-main" : ""} bg-gradient-to-b from-[#0A0A0A] to-dark-main`}
          onClick={() => setSide(ECoinflipSide.YELLOW)}
        >
          <Image
            src="/assets/v2/coinflip/gold_320.png"
            width={68.54}
            height={68.54}
            alt="Side"
            className="rounded-full"
          />
        </div>

        <div
          onClick={() => setSide(ECoinflipSide.WHITE)}
          className={`flex h-[117px] w-[223px] items-center justify-center rounded-lg ${side === ECoinflipSide.WHITE ? "border border-white" : ""} bg-gradient-to-b from-[#0A0A0A] to-dark-main`}
        >
          <Image
            src="/assets/v2/coinflip/white_320.png"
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
          variant={isSiteLoading ? "skeleton" : "default"}
          onClick={() => {
            placeBet();
            toggleModal(EModalType.COINFLIP_CREATE, "close");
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
