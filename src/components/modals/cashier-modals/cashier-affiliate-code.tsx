import { Trans } from "@lingui/react/macro";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useState } from "react";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { AFFILIATE_QUERY_KEYS } from "@/features/affiliates/constants";
import {
  affiliateUse,
  getUsedAffiliateCode,
} from "@/features/affiliates/domain";
import { getDailyBonusCap } from "@/features/wallet/domain";
import Check from "@/icons/check.svg";
import Coin from "@/icons/coin.svg";
import InfoFilled from "@/icons/info_filled.svg";

import { Button } from "../../ui/button";
import { Input } from "../../ui/input";

const AffiliateCode = () => {
  const [code, setCode] = useState<string>("");

  const RedeemCodeMutation = useMutation({
    mutationFn: affiliateUse,
  });

  const { data: affiliateData } = useQuery({
    queryKey: [AFFILIATE_QUERY_KEYS.USED_AFFILIATE],
    queryFn: () => getUsedAffiliateCode(),
  });

  const { data: dailyBonusCap, isFetching: dailyBonusCapLoading } = useQuery({
    queryKey: ["GET_DAILY_BONUS_CAP"],
    queryFn: () => getDailyBonusCap(),
  });

  const displayCode = affiliateData?.data?.code || "CSGODIAMONDS";
  const activatedAt = affiliateData?.data?.activatedAt;
  const hasDeposited = affiliateData?.data?.hasDeposited;

  const isInCooldown = hasDeposited
    ? false
    : activatedAt &&
      new Date() <
        new Date(new Date(activatedAt).getTime() + 5 * 24 * 60 * 60 * 1000);

  const canChangeDate = isInCooldown
    ? activatedAt &&
      new Date(
        new Date(activatedAt).getTime() + 5 * 24 * 60 * 60 * 1000,
      ).toLocaleDateString("en-US", { timeZone: "UTC" })
    : null;

  const coinsEarned = dailyBonusCap?.data ? 100 - dailyBonusCap.data : 100;

  return (
    <div className="flex w-full animate-fade-in flex-col gap-3">
      <div className="flex w-full items-center gap-3">
        <span className="text-xs font-semibold text-light-4 flex items-center gap-1">
          <Trans id="profile.affiliate.referralCode">Referral Code</Trans>
          <TooltipProvider delayDuration={100}>
            <Tooltip>
              <TooltipTrigger className="cursor-pointer">
                <InfoFilled className="size-3 text-light-4" />
              </TooltipTrigger>
              <TooltipContent
                side="top"
                align="center"
                className="max-w-72 bg-dark-1 p-0 shadow-lg border border-light-5"
              >
                <div className="flex flex-col gap-3 p-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Coin className="size-3 text-primary" />
                      <span className="font-semibold text-white">
                        <Trans id="cashier.affiliate.depositBonus.1">
                          2.5% Deposit Bonus
                        </Trans>
                      </span>
                    </div>
                    <span className={`text-xs font-semibold  text-light-2`}>
                      {dailyBonusCapLoading ? (
                        <span className="animate-pulse">--</span>
                      ) : (
                        `${coinsEarned}/100`
                      )}
                    </span>
                  </div>

                  {/* Progress bar */}
                  <div className="w-full">
                    <div className="h-2 w-full rounded-full bg-gray-700">
                      <div
                        className={`h-2 rounded-full bg-green-1 transition-all duration-300`}
                        style={{
                          width: `${Math.min((coinsEarned / 100) * 100, 100)}%`,
                        }}
                      />
                    </div>
                  </div>

                  <p className="text-sm text-light-3">
                    <Trans id="profile.affiliate.getCoins">
                      Get up to{" "}
                      <span className="font-medium text-white">100 coins</span>{" "}
                      extra every 24 hours by depositing using affiliate codes.
                    </Trans>
                  </p>
                </div>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </span>
        <div className="flex gap-1 items-center">
          <div className="rounded-full bg-green-5/10 shadow-[inset_0px_1px_0px_rgba(0,_255,_106,_0.1)] px-3 py-1 text-xs font-medium text-green-5">
            <Trans id="cashier.affiliate.depositBonus">2.5% Bonus</Trans>
          </div>
          <div className="rounded-full bg-[#4EFFF3]/10 px-3 py-1 text-xs font-medium text-[#4EFFF3] shadow-[inset_0px_1px_0px_rgba(78,_255,_243,_0.1)]">
            <Trans id="cashier.affiliate.freeCases.1cls"> + 3 Free Cases</Trans>
          </div>
        </div>
        <div className="ml-auto flex items-center gap-0.5 text-xs font-medium text-foreground">
          $1 = 1.64
          <Coin />
        </div>
      </div>
      <div className="flex size-full items-center gap-3">
        <Input
          variant={"tertiary"}
          type="text"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder={displayCode}
          inputSize={"lg"}
          disabled={
            RedeemCodeMutation.isSuccess ||
            RedeemCodeMutation.isPending ||
            !!isInCooldown
          }
        />

        <Button
          size={"lg"}
          className="h-10"
          onClick={() => RedeemCodeMutation.mutate(code)}
          disabled={
            RedeemCodeMutation.isPending ||
            RedeemCodeMutation.isSuccess ||
            !!isInCooldown
          }
        >
          {RedeemCodeMutation.isSuccess ? (
            <div className="flex items-center gap-2">
              <Check className="size-4" />
              <Trans id="profile.affiliate.claimed">Claimed</Trans>
            </div>
          ) : RedeemCodeMutation.isPending ? (
            <Trans id="profile.affiliate.claiming">Claiming...</Trans>
          ) : isInCooldown ? (
            <Trans id="profile.affiliate.cooldown">Cooldown</Trans>
          ) : (
            <Trans id="profile.affiliate.claim">Claim</Trans>
          )}{" "}
        </Button>
      </div>

      {isInCooldown && (
        <p className="text-xs text-light-3">
          <Trans id="profile.affiliate.changeCode">
            You can change your affiliate code again on{" "}
            <span className="text-yellow-3">{canChangeDate}</span> or after one
            deposit.
          </Trans>
        </p>
      )}
    </div>
  );
};

export default AffiliateCode;
