import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import { Modal } from "@/components/modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Icons } from "@/constants/icons";
import { EModalType } from "@/features/modal/types";
import { tipUser } from "@/features/wallet/domain";
import { useModal } from "@/hooks/useModal";

const TipModal = () => {
  const { isOpen, closeModal, data } = useModal(EModalType.TIP_USER);
  const [tipAmount, setTipAmount] = useState<number>(0);
  const [userName, setUserName] = useState<string>("");
  const [userId, setUserId] = useState<string>("");
  const onSubmit = (amount: number) => {
    tipUser(amount, userId).then((res) => {
      if (res) {
        if (res.status === 200) {
          toast.success(`Successfully tipped ${userName}`);
          closeModal();
        } else {
          toast.error(res.data.message);
        }
      }
    });
  };

  const handleSubmit = () => {
    if (tipAmount > 0) {
      onSubmit(tipAmount);
      setTipAmount(0);
    }
  };

  useEffect(() => {
    if (data) {
      setUserName(data.userName);
      setUserId(data.userId);
    }
  }, [data]);

  return (
    <Modal
      isOpen={isOpen}
      onClose={closeModal}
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
