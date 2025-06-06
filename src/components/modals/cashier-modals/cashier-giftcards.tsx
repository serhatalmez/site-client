import { ChevronLeft } from "lucide-react";

import PulseIframe from "@/components/pulse-iframe";
import { ButtonContexts, ButtonTypes } from "@/types/google";
import { trackButtonClick } from "@/utils/google";

import { Button } from "../../ui/button";
import ProviderCard from "./cashier-provider-card";
import RedeemCode from "./cashier-redeem-code";

interface IGiftCardsProps {
  toggled: boolean;
  onBack: () => void;
  type: string | undefined;
}

const GiftCards = ({ toggled, onBack, type = "KINGUIN" }: IGiftCardsProps) => {
  const giftcardVariants = [
    {
      logo: "/assets/v2/cashier/providers-v.2.3/giftcards/code-5.webp",
      link: "https://www.kinguin.net/category/294287/csgold-5-gift-card",
      name: "$5 Giftcard",
    },
    // {
    //   logo: "/assets/v2/cashier/providers-new/giftcards/giftcard-code-10.png",
    //   link: "",
    //   name: "$10 Giftcard",
    // },
    {
      logo: "/assets/v2/cashier/providers-v.2.3/giftcards/code-25.webp",
      link: "https://www.kinguin.net/category/294293/csgold-25-gift-card",
      name: "$25 Giftcard",
    },
    {
      logo: "/assets/v2/cashier/providers-v.2.3/giftcards/code-50.webp",
      link: "https://www.kinguin.net/category/294294/csgold-50-gift-card",
      name: "$50 Giftcard",
    },
    {
      logo: "/assets/v2/cashier/providers-v.2.3/giftcards/code-100.webp",
      link: "https://www.kinguin.net/category/294296/csgold-100-gift-card",
      name: "$100 Giftcard",
    },
    {
      logo: "/assets/v2/cashier/providers-v.2.3/giftcards/code-250.webp",
      link: "https://www.kinguin.net/category/294298/csgold-250-gift-card",
      name: "$250 Giftcard",
    },
    {
      logo: "/assets/v2/cashier/providers-v.2.3/giftcards/code-500.webp",
      link: "https://www.kinguin.net/category/294299/csgold-500-gift-card/",
      name: "$500 Giftcard",
    },
  ];

  if (!toggled || !type) return null;

  return (
    <div className="flex flex-col gap-6">
      <Button
        variant="secondary"
        className="w-fit px-3"
        onClick={() => onBack()}
      >
        <ChevronLeft className="-ml-1" />
        Back
      </Button>
      {type === "KINGUIN" ? (
        <div className="flex w-full flex-col gap-4">
          <div className="flex w-full items-center justify-between">
            <span className="text-sm font-semibold text-light-2">
              Giftcards
            </span>
            <span className="text-[10px] text-light-3">
              PROVIDED BY KINGUIN
            </span>
          </div>
          <div className="grid grid-cols-4 gap-4">
            {giftcardVariants.map((variant) => (
              <ProviderCard
                key={variant.name}
                logo={variant.logo}
                name={variant.name}
                giftcard
                onClick={() => {
                  trackButtonClick({
                    button_type: ButtonTypes.DEPOSIT,
                    button_context: ButtonContexts.MODAL,
                    mode: variant.name,
                  });
                  window.open(variant.link, "_blank");
                }}
              />
            ))}
          </div>
        </div>
      ) : (
        <PulseIframe />
      )}

      <div className="flex animate-fade-in flex-col gap-4 pb-5">
        <RedeemCode />
      </div>
    </div>
  );
};

export default GiftCards;
