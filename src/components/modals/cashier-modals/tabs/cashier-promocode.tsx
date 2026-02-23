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
    <div className="relative flex w-full flex-col items-center justify-center gap-5 rounded-lg bg-dark-2 py-6 transition-all duration-300 ease-in-out">
      <RewardsEmblem className="size-12" />
      <div className="flex flex-col items-center justify-center gap-3 font-semibold text-light-1">
        <Trans id="cashier.promocode.title">Redeem Promocode</Trans>
        <span className="flex items-center gap-1 text-xs font-medium text-light-4">
          <Trans id="cashier.promocode.desc.1">
            Trying to redeem a Giftcard?
          </Trans>
          <div
            className="cursor-pointer text-light-2 underline"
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
          className="h-10 w-full text-xs md:min-w-[375px]"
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
