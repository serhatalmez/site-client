"use client";

import { BetInput } from "@/components/BetInput";
import { Modal } from "@/components/Modal";
import { useCoinflipContext } from "@/contexts/CoinflipContext";
import { useModalContext } from "@/contexts/ModalContext";
import { EModalType } from "@/contexts/ModalContext/constants";

const CoinflipCreate = () => {
  const { openedModals, toggleModal } = useModalContext();
  const { amount, setAmount } = useCoinflipContext();

  return (
    <Modal
      isOpen={openedModals.COINFLIP_CREATE === true}
      onClose={() => toggleModal(EModalType.COINFLIP_CREATE, "close")}
      title={
        <div className="!px-0 !pt-0 text-lg font-bold text-white">
          Create Coinflip
        </div>
      }
      className="!max-w-[540px] !p-6"
    >
      <div className="mt-6">
        <div className="mb-6 h-1 w-full bg-gradient-to-r from-gray-light to-transparent"></div>

        <BetInput
          type="inside-label"
          disableExtraButtons={true}
          betAmount={amount}
          onBetAmountChange={setAmount}
          className=""
        />
      </div>
      <div>YELLOW | WHITE</div>
    </Modal>
  );
};

export { CoinflipCreate };
