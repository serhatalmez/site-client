import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import toast from "react-hot-toast";

import { EModalType } from "@/features/modal/types";
import { redeemPromoCode } from "@/features/wallet/domain";
import { useModal } from "@/hooks/useModal";

import { Button } from "../../ui/button";
import { Input } from "../../ui/input";

const RedeemCode = () => {
  const [code, setCode] = useState<string>("");
  const cashierModal = useModal(EModalType.CASHIER);

  const { mutate } = useMutation({
    mutationFn: redeemPromoCode,
    onSuccess: (response) => {
      if (response.success) {
        toast.success("Promo code redeemed successfully");
        cashierModal.closeModal();
      } else {
        toast.error("Invalid promo code");
      }
    },
    onError: () => {
      toast.error("An error occurred while redeeming the promo code");
    },
  });

  const handleRedeemCodeInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/[^a-zA-Z0-9]/g, "");
    value = value.slice(0, 16);
    const formattedValue = value.match(/.{1,4}/g)?.join("-") || value;

    setCode(formattedValue);
  };

  return (
    <div className="flex w-full animate-fade-in flex-col gap-4">
      <span className="text-sm font-semibold text-light-3">
        Redeem Giftcard
      </span>
      <div className="items-bcenter flex size-full gap-3">
        <Input
          type="text"
          value={code}
          onChange={handleRedeemCodeInput}
          placeholder="XXXX-XXXX-XXXX-XXXX"
          className="h-12"
        />

        <Button
          variant="secondary"
          onClick={() => {
            mutate({ code });
          }}
          className="-z-0 h-12"
        >
          Redeem
        </Button>
      </div>
    </div>
  );
};

export default RedeemCode;
