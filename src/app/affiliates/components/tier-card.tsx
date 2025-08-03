import { Trans } from "@lingui/react/macro";
import Image from "next/image";
import { twMerge } from "tailwind-merge";

import Checkbox from "@/icons/check.svg";
import Coin from "@/icons/coin.svg";
import TierLocked from "@/icons/tier_locked.svg";
import TierUnlocked from "@/icons/tier_unlocked.svg";
import { commafy } from "@/utils/commafy";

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
      className={twMerge(
        "flex flex-col items-center justify-center overflow-hidden gap-8 rounded-md border border-dark-1 bg-dark-2 px-8 py-6 text-white",
      )}
      style={
        !locked
          ? {
              background: `linear-gradient(180deg, ${gradientColor} 0%, #181A22 73.96%)`,
            }
          : {}
      }
    >
      <div className="relative flex h-3/6 w-full flex-col gap-6">
        <div className="absolute -top-4 right-0 size-32 -translate-x-4 -translate-y-1/2 rotate-[15deg] opacity-30 blur-sm">
          <div className="flex size-full items-end justify-center">
            <Image src={icon} alt="tier" width={133} height={121} />
          </div>
        </div>
        <div className="absolute right-0 top-12 size-8 -translate-x-20 -translate-y-1/2 rotate-[210deg] opacity-15">
          <div className="flex size-full items-end justify-center">
            <Image src={icon} alt="tier" width={37} height={34} />
          </div>
        </div>
        <div className="absolute right-0 top-12 size-16 -translate-y-1/2 translate-x-4 rotate-[160deg] opacity-5">
          <div className="flex size-full items-end justify-center">
            <Image src={icon} alt="tier" width={60} height={55} />
          </div>
        </div>
        <div className="flex gap-4">
          <div className="flex size-14 items-end justify-center">
            <Image src={icon} alt="tier" width={56} height={50} />
          </div>
          <div
            className={twMerge(
              "flex flex-col gap-0.5",
              locked ? "text-[#5A6071]" : "text-yellow-2",
            )}
          >
            <div className="text-lg font-semibold text-white">{name}</div>
            <div className="flex items-center gap-2">
              {locked ? (
                <TierLocked className="size-3.5" />
              ) : (
                <TierUnlocked className="size-3.5" />
              )}
              <div className="text-sm">
                {locked ? (
                  <Trans id="affiliate.locked">Locked</Trans>
                ) : (
                  <Trans id="affiliate.unlocked">Unlocked</Trans>
                )}
              </div>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3 text-sm opacity-80">
          <div className="font-normal text-[#7E88A3]">
            <Trans id="affiliates.tiers.tittle.1">Wagered</Trans>
          </div>
          <div className="flex items-center gap-2">
            <Coin className="size-4" />
            <div className="text-sm text-white">{commafy(wagered)}</div>
          </div>
        </div>
      </div>
      <div className="flex h-4/6 w-full flex-col justify-center gap-4 text-sm">
        <div
          className={twMerge(
            "flex items-center gap-2",
            locked ? "text-[#5A6071]" : "text-[#58F67B]",
          )}
        >
          <Checkbox className="size-3" />
          <div className="text-sm text-[#7E88A3]">
            {commission}
            <Trans id="affiliates.tiers.title.2">Commission</Trans>
          </div>
        </div>
        <div
          className={twMerge(
            "flex items-center gap-2",
            locked ? "text-[#5A6071]" : "text-[#58F67B]",
          )}
        >
          <Checkbox className="size-3" />
          <div className="text-sm text-[#7E88A3]">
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
