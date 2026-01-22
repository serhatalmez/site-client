import { Trans } from "@lingui/react/macro";
import Image from "next/image";
import { twMerge } from "tailwind-merge";

import Checkbox from "@/icons/check.svg";
import Coin from "@/icons/coin.svg";
import TierLocked from "@/icons/tier_locked.svg";
import TierUnlocked from "@/icons/tier_unlocked.svg";
import { commafy } from "@/utils/commafy";

import { cn } from "@/lib/utils";
import type { TierProps } from "./tiers";

interface TierCardProps {
  tier: TierProps;
  locked: boolean;
}

const TierCard: React.FC<TierCardProps> = ({
  tier: { name, icon, wagered, commission, minimumReferrals, gradientColor },
  locked,
}) => {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center overflow-hidden gap-6 rounded-xl border border-white/5  px-8 py-6 text-white",
        locked ? "bg-dark-2" : "bg-dark-1",
      )}
    >
      <div className="relative flex h-3/6 w-full flex-col gap-6">
        <div className="flex gap-4">
          <div className="flex size-14 items-end justify-center">
            <Image src={icon} alt="tier" width={56} height={50} />
          </div>
          <div
            className={twMerge(
              "flex flex-col gap-4",
              locked ? "text-light-4" : "text-green-5",
            )}
          >
            <div className="text-lg font-bold text-white">{name}</div>
            <div className="flex items-center gap-2">
              {locked ? (
                <TierLocked className="size-3.5" />
              ) : (
                <TierUnlocked className="size-3.5" />
              )}
              <div
                className={cn(
                  "text-xs text-light-4 font-semibold",
                  !locked && "text-green-5",
                )}
              >
                {locked ? (
                  <Trans id="affiliate.locked">Locked</Trans>
                ) : (
                  <Trans id="affiliate.unlocked">Unlocked</Trans>
                )}
              </div>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <div className="flex items-center gap-2">
            <Coin className="size-3.5" />
            <div className="text-sm font-bold text-light-1">
              {commafy(wagered)}
            </div>
          </div>
          <div className="font-semibold text-xs text-light-4">
            <Trans id="affiliates.tiers.commissionEarned">
              Commission Earned
            </Trans>
          </div>
        </div>
      </div>
      <div className="flex h-4/6 w-full flex-col justify-center gap-4 text-sm">
        <div
          className={cn(
            "flex items-center gap-2",
            locked ? "text-light-4" : "text-light-3",
          )}
        >
          <Checkbox className="size-3" />
          <div
            className={cn(
              "text-sm text-light-4 font-semibold",
              !locked && "text-light-3",
            )}
          >
            {commission} <Trans id="affiliates.tiers.title.2">Commission</Trans>
          </div>
        </div>
        <div
          className={cn(
            "flex items-center gap-2",
            locked ? "text-light-4" : "text-light-3",
          )}
        >
          <Checkbox className="size-3" />
          <div
            className={cn(
              "text-sm font-semibold text-light-4",
              !locked && "text-light-3",
            )}
          >
            {minimumReferrals}{" "}
            <Trans id="affiliates.tiers.title.3">
              Minimum referrals to claim
            </Trans>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TierCard;
