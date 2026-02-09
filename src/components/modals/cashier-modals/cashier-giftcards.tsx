import { ChevronLeft } from "lucide-react";

import PulseIframe from "@/components/pulse-iframe";
import {
  KinguinGiftcardVariants,
  VersoliteGiftcardVariants,
} from "@/features/wallet/constants";
import { ButtonContexts, ButtonTypes } from "@/types/google";
import { trackButtonClick } from "@/utils/google";

import { Button } from "../../ui/button";
import Giftcard from "./cashier-giftcard";
import ProviderCard from "./cashier-provider-card";
import RedeemCode from "./cashier-redeem-code";

interface GiftcardContentProps {
  toggled: boolean;
  onBack: () => void;
  type: string | undefined;
}

const GIFTCARD_PROVIDERS = [
  {
    name: "KINGUIN",
    content: (
      <div className="grid grid-cols-4 gap-4">
        {KinguinGiftcardVariants.map((variant) => (
          <Giftcard
            key={variant.name + variant.link}
            name={variant.name}
            gemCount={variant.gemCount}
            depositAmount={variant.depositAmount}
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
    ),
  },
  {
    name: "PULSE",
    content: <PulseIframe />,
  },
  {
    name: "VERSOLITE",
    content: (
      <div className="grid grid-cols-4 gap-4">
        {VersoliteGiftcardVariants.map((variant) => (
          <ProviderCard
            key={variant.name + variant.link}
            logo={"https://cdn.csgold.bet" + variant.logo}
            name={variant.name}
            giftcard
            onClick={() => {
              trackButtonClick({
                button_type: ButtonTypes.DEPOSIT,
                button_context: ButtonContexts.MODAL,
                mode: variant.name,
              });
              window.open(variant.link, "_blank", "noreferrer");
            }}
          />
        ))}
      </div>
    ),
  },
];

const GiftcardContent = ({
  toggled,
  onBack,
  type = "KINGUIN",
}: GiftcardContentProps) => {
  const provider = GIFTCARD_PROVIDERS.find(
    (provider) => provider.name === type,
  );

  if (!toggled || !type || !provider) return null;

  return (
    <div className="flex flex-col gap-6">
      <Button
        variant="secondary"
        className="w-fit px-3"
        onClick={() => onBack()}
      >
        <ChevronLeft className="-ml-1" />
        Back
        <p className="ml-2 text-base text-light-1 font-semibold">
          Deposit with Giftcards
        </p>
      </Button>
      {provider.content}

      <div className="flex animate-fade-in flex-col gap-4">
        <RedeemCode />
      </div>
    </div>
  );
};

export default GiftcardContent;
