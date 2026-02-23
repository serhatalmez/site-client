import { ChevronLeft } from "lucide-react";

import PulseIframe from "@/components/pulse-iframe";
import {
  KinguinGiftcardVariants,
  VersoliteGiftcardVariants,
} from "@/features/wallet/constants";
import { ButtonContexts, ButtonTypes } from "@/types/google";
import { trackButtonClick } from "@/utils/google";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Plus from "@/icons/plus.svg";
import { useState } from "react";
import { FixedSizeList } from "react-window";
import { Button } from "../../ui/button";
import Giftcard from "./cashier-giftcard";
import ProviderCard from "./cashier-provider-card";
import RedeemCode from "./cashier-redeem-code";
interface GiftcardContentProps {
  toggled: boolean;
  onBack: () => void;
  type: string | undefined;
  changeProvider: (methodName: string) => void;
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
  changeProvider,
}: GiftcardContentProps) => {
  const provider = GIFTCARD_PROVIDERS.find(
    (provider) => provider.name === type,
  );

  if (!toggled || !type || !provider) return null;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            variant="link"
            className="w-fit px-3"
            onClick={() => onBack()}
          >
            <ChevronLeft className="-ml-1" />
            Back
          </Button>
          <p className="text-base font-semibold text-light-1">
            Deposit with {provider.name === "KINGUIN" ? "Paypal" : "Giftcards"}
          </p>
        </div>
        {provider.name !== "KINGUIN" && (
          <div className="flex items-center gap-2">
            <Select
              value={provider.name}
              onValueChange={(value) => {
                const selected = GIFTCARD_PROVIDERS.find(
                  (provider) => provider.name === value,
                );
                if (selected) {
                  changeProvider(selected.name);
                }
              }}
            >
              <SelectTrigger className="h-8 basis-auto" variant="dark">
                <SelectValue asChild>
                  <span className="capitalize">
                    {provider.name.toLowerCase() || "Select Provider"}
                  </span>
                </SelectValue>
              </SelectTrigger>
              <SelectContent className="!w-[300px]">
                {GIFTCARD_PROVIDERS.slice(1, GIFTCARD_PROVIDERS.length).map(
                  (provider) => (
                    <SelectItem key={provider.name} value={provider.name}>
                      <div className="flex items-center gap-2 capitalize">
                        {provider.name.toLowerCase()}
                      </div>
                    </SelectItem>
                  ),
                )}
              </SelectContent>
            </Select>
            <div className="flex size-8 min-h-8 min-w-8 items-center justify-center rounded-lg bg-light-1">
              <Plus className="size-4 text-dark-1" />
            </div>
          </div>
        )}
      </div>
      {provider.content}

      <div className="flex animate-fade-in flex-col gap-4">
        <RedeemCode />
      </div>
    </div>
  );
};

export default GiftcardContent;
