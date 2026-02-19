import { Trans } from "@lingui/react/macro";
import React from "react";

import { Button } from "@/components/ui/button";

import RakebackEmblem from "@/icons/rakeback_emblem.svg";
import VIPEmblem from "@/icons/vip_emblem.svg";
import Info from "@/icons/info_filled.svg";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { CoinDisplayer } from "@/components/coin-displayer";
import { useMutation } from "@tanstack/react-query";
import { claimRakeback } from "@/features/rewards/domain";

interface RakebackProps {
  rakeAmount: number;
}

const Rakeback: React.FC<RakebackProps> = ({ rakeAmount }) => {
  const [claimed, setClaimed] = React.useState(false);

  const {
    mutate: claimRakebackMutation,
    isPending,
    isSuccess,
  } = useMutation({
    mutationFn: claimRakeback,
    onSuccess: () => {
      setClaimed(true);
    },
  });

  return (
    <div className="mb-8 flex w-full flex-col gap-3">
      <span className="text-xs text-light-4 font-semibold">Rakeback</span>
      <div className="relative flex gap-4 max-md:flex-col">
        <div className="p-6 bg-dark-1 flex w-full rounded-lg gap-6 items-center h-full">
          <RakebackEmblem className="size-[50px] shrink-0" />
          <div className="flex flex-col justify-between self-stretch">
            <span className="text-white font-semibold text-lg inline-flex items-center gap-3">
              <Trans id="rewards.rakeback.rakeback">Instant Rakeback</Trans>
              <TooltipProvider delayDuration={0}>
                <Tooltip>
                  <TooltipContent side="top" className="max-w-xs">
                    <p className="text-xs text-light-2">
                      <Trans id="rewards.rakeback.vipTooltip">
                        VIP members receive an exclusive rakeback bonus on all
                        their bets, enhancing their overall rewards experience.
                      </Trans>
                    </p>
                  </TooltipContent>
                  <TooltipTrigger className="size-4">
                    <Info className="size-4 text-light-3" />
                  </TooltipTrigger>
                </Tooltip>
              </TooltipProvider>
            </span>
            <p className="text-xs text-light-4">
              <Trans id="rewards.rakeback.description">
                Earn commission from every bet you place.
              </Trans>
            </p>
          </div>
          {/* <div
            className={
              "flex items-center rounded-lg bg-dark-2 px-4 py-3 text-xs font-medium text-light-4"
            }
          >
            <span>
              <Trans id="rewards.rakeback.available">Available Balance:</Trans>
            </span>
          </div> */}
          <Button
            variant="green"
            className="w-auto ml-auto"
            loading={isPending}
            onClick={() => claimRakebackMutation()}
            disabled={rakeAmount <= 0 || isPending || isSuccess}
          >
            {isPending ? (
              <Trans id="rewards.rakeback.claiming">Claiming...</Trans>
            ) : isSuccess ? (
              <Trans id="rewards.rakeback.claimed">Claimed</Trans>
            ) : rakeAmount > 0 ? (
              <>
                <Trans id="rewards.rakeback.claim">Claim</Trans>
                <CoinDisplayer amount={rakeAmount} className="text-black" />
              </>
            ) : (
              <Trans id="rewards.rakeback.no_rake">No Rake to Claim</Trans>
            )}
          </Button>
        </div>
        <div className="p-6 bg-dark-1 flex rounded-lg items-center gap-6 whitespace-nowrap">
          <VIPEmblem className="size-[50px]" />
          <p className="text-white font-semibold text-lg inline-flex items-center gap-3">
            <Trans id="rewards.rakeback.vip">VIP Bonus</Trans>
            <TooltipProvider delayDuration={0}>
              <Tooltip>
                <TooltipContent side="top">
                  <p className="text-xs text-light-2">
                    <Trans id="rewards.rakeback.vipTooltip">
                      VIP members receive an exclusive rakeback bonus on all
                      their bets, enhancing their overall rewards experience.
                    </Trans>
                  </p>
                </TooltipContent>
                <TooltipTrigger className="size-4">
                  <Info className="size-4 text-light-3" />
                </TooltipTrigger>
              </Tooltip>
            </TooltipProvider>
          </p>
          <Button variant="link" className="!px-4">
            <Trans id="rewards.rakeback.coming_soon">Coming Soon</Trans>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Rakeback;
