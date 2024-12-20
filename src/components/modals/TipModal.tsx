import { useState } from "react";

import { Modal } from "@/components/modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Icons } from "@/constants/icons";

interface TipModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (amount: number) => void;
  userName?: string;
}

const TipModal: React.FC<TipModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  userName,
}) => {
  const [tipAmount, setTipAmount] = useState<number>(0);

  const handleSubmit = () => {
    if (tipAmount > 0) {
      onSubmit(tipAmount);
      setTipAmount(0);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Tip: ${userName}`}
      className="!max-w-[512px]"
    >
      <div className="flex w-full flex-col gap-4 p-4">
        <div className="flex h-12 items-center rounded-md border border-white/10 p-1">
          <Icons.Coin className="size-8 text-gold-main" />
          <Input
            type="number"
            variant={"transparent"}
            placeholder="Enter tip amount"
            className="h-12"
            value={tipAmount}
            onChange={(e) => setTipAmount(Number(e.target.value))}
          />
        </div>
        <Button className="font-semibold uppercase" onClick={handleSubmit}>
          Confirm
        </Button>
      </div>
    </Modal>
  );
};

TipModal.displayName = "TipModal";

export { TipModal };
