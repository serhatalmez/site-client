"use client";

import { Modal } from "@/components/modal";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";

import { Button } from "../ui/button";

const BigWin = () => {
  const bigWinModal = useModal(EModalType.BIG_WIN);
  const cashierModal = useModal(EModalType.CASHIER);

  return (
    <Modal
      className="flex !max-w-lg flex-col items-center justify-center rounded-xl border border-gray-b bg-gray-main"
      isOpen={bigWinModal.isOpen}
      onClose={bigWinModal.closeModal}
      showHeader={false}
      title="Big Win"
    >
      <div className="flex size-full flex-col gap-4 px-4 py-5">
        <div className="flex flex-col items-center justify-center gap-2">
          <div className="text-xl font-semibold text-gold-main">Big Win💰</div>
          <div className="text-center">
            Remember, playing smart means knowing when to take your profits.
            Ready to <span className="text-gold-main">cash out?</span>
          </div>
        </div>
        <div className="flex items-center justify-center gap-4">
          <Button
            size="md"
            shadows="gold"
            variant="sprite"
            onClick={() => {
              bigWinModal.closeModal();
              cashierModal.openModal({ type: "WITHDRAW" });
            }}
          >
            Withdraw Now
          </Button>
          <Button
            size="md"
            variant="secondary"
            onClick={() => {
              bigWinModal.closeModal();
            }}
          >
            Keep Playing
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export { BigWin };
