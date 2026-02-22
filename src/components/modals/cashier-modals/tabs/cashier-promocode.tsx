import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { redeemPromoCode } from "@/features/wallet/domain";
import RewardsEmblem from "@/icons/rewards_emblem.svg";
import { Trans } from "@lingui/react/macro";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import toast from "react-hot-toast";

const CashierPromocode = ({
  redirectToDepositTab,
}: {
  redirectToDepositTab: (groupId?: string, providerId?: string) => void;
}) => {
  const [promocode, setPromocode] = useState("");

  const promoCodeMutation = useMutation({
    mutationFn: redeemPromoCode,
    onSuccess: (response) => {
      if (response.success) {
        toast.success("Promo code redeemed successfully");
      } else {
        toast.error("Invalid promo code");
      }
    },
    onError: () => {
      toast.error("An error occurred while redeeming the promo code");
    },
  });

  return (
    <div className="relative flex w-full py-6 flex-col items-center justify-center gap-5 transition-all duration-300 ease-in-out bg-dark-2 rounded-lg">
      <RewardsEmblem className="size-12" />
      <div className="flex flex-col gap-3 items-center justify-center font-semibold text-light-1">
        <Trans id="cashier.promocode.title">Redeem Promocode</Trans>
        <span className="font-medium text-xs text-light-4 flex items-center gap-1">
          <Trans id="cashier.promocode.desc.1">
            Trying to redeem a Giftcard?
          </Trans>
          <div
            className="underline text-light-2 cursor-pointer"
            onClick={() => redirectToDepositTab("paypal", "KINGUIN")}
          >
            <Trans id="cashier.promocode.desc.2">Go here →</Trans>
          </div>
        </span>
      </div>
      <div className="flex flex-col gap-2">
        <Input
          variant={"secondary"}
          placeholder="Enter your promocode"
          value={promocode}
          onChange={(e) => setPromocode(e.target.value)}
          className="w-full md:min-w-[375px] h-10 text-xs"
        />
        <Button
          className="h-10"
          disabled={!promocode.trim()}
          onClick={() => {
            promoCodeMutation.mutate({ code: promocode });
          }}
        >
          <Trans id="cashier.promocode.redeem">Redeem</Trans>
        </Button>
      </div>
    </div>
  );
};

export default CashierPromocode;
