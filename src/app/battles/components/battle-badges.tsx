import { Trans } from "@lingui/react/macro";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { EBattleMode } from "@/features/battles/constants";
import type { CaseBattleInterface } from "@/features/battles/types";
import BattleCursed from "@/icons/battle_cursed.svg";
import Bolt from "@/icons/bolt.svg";
import Clover from "@/icons/clover.svg";
import DiscountIcon from "@/icons/discount.svg";
import Logo from "@/icons/logo.svg";
import PortionIcon from "@/icons/portion.svg";
import TierLocked from "@/icons/tier_locked.svg";
import Warning from "@/icons/warning.svg";

const BattleBadges = ({
  battle,
  className,
}: {
  battle: CaseBattleInterface;
  className: string;
}) => {
  return (
    <div className={className}>
      {battle.isFastSpin && (
        <TooltipProvider delayDuration={0}>
          <Tooltip>
            <TooltipTrigger>
              <div className="flex items-center justify-center rounded-full bg-yellow-4 p-2">
                <Bolt className="size-3.5 fill-yellow-2 text-yellow-2" />
              </div>
            </TooltipTrigger>
            <TooltipContent>
              {" "}
              <Trans id="battle.badge.fastSpin">Fast Spin</Trans>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      )}

      {battle.isPrivate && (
        <TooltipProvider delayDuration={0}>
          <Tooltip>
            <TooltipTrigger>
              <div className="flex items-center justify-center rounded-full bg-red-4 p-2">
                <TierLocked className="size-3.5 text-red-1" />
              </div>
            </TooltipTrigger>
            <TooltipContent>
              <Trans id="battle.badge.private">Private Battle</Trans>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      )}
      {battle.isCrazy && (
        <TooltipProvider delayDuration={0}>
          <Tooltip>
            <TooltipTrigger>
              <div className="flex items-center justify-center rounded-full bg-purple-1/20 p-2">
                <BattleCursed className="size-3.5 text-purple-2" />
              </div>
            </TooltipTrigger>
            <TooltipContent>
              <Trans id="battle.badge.cursed">Cursed Mode</Trans>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      )}
      {battle.battleMode === EBattleMode.TERMINAL && (
        <TooltipProvider delayDuration={0}>
          <Tooltip>
            <TooltipTrigger>
              <div className="flex items-center justify-center rounded-full bg-yellow-4 p-2">
                <Warning className="size-3.5 text-yellow-2" />
              </div>
            </TooltipTrigger>
            <TooltipContent>
              <Trans id="battle.badge.terminal">Terminal Mode</Trans>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      )}
      {battle.battleMode === EBattleMode.JACKPOT && (
        <TooltipProvider delayDuration={0}>
          <Tooltip>
            <TooltipTrigger>
              <div className="flex items-center justify-center rounded-full bg-green-4 p-2">
                <Clover className="size-3.5 text-green-1" />
              </div>
            </TooltipTrigger>
            <TooltipContent>
              <Trans id="battle.badge.jackpot">Jackpot Mode</Trans>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      )}
      {battle.isGoldenSpin && (
        <TooltipProvider delayDuration={0}>
          <Tooltip>
            <TooltipTrigger>
              <div className="flex items-center justify-center rounded-full bg-yellow-4 p-2">
                <Logo className="size-3.5 text-yellow-2" />
              </div>
            </TooltipTrigger>
            <TooltipContent>
              <Trans id="battle.badge.goldenSpin">Gold Spin</Trans>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      )}
      {battle.percentPaid < 1 && (
        <TooltipProvider delayDuration={0}>
          <Tooltip>
            <TooltipTrigger>
              <div className="flex items-center gap-2 rounded-full bg-[#15324D] p-2 pr-3">
                {battle.isFunded ? (
                  <>
                    <PortionIcon className="size-full text-[#47A6FF]" />
                    <div className="text-xs font-medium text-[#47A6FF]">
                      {battle.percentPaid < 1
                        ? `${(100 - battle.percentPaid * 100).toFixed(0)}%`
                        : "No Discount"}
                    </div>
                  </>
                ) : (
                  <>
                    <DiscountIcon className="size-full text-[#47A6FF]" />
                    <div className="text-xs font-medium text-[#47A6FF]">
                      {battle.percentPaid < 1
                        ? `${(100 - battle.percentPaid * 100).toFixed(0)}%`
                        : "No Discount"}
                    </div>
                  </>
                )}
              </div>
            </TooltipTrigger>
            <TooltipContent>
              {battle.isFunded ? (
                <Trans id="battle.badge.sponsored">
                  Sponsored Mode, some user paid
                </Trans>
              ) : (
                <Trans id="battle.badge.discount">
                  Discount Mode, you will receive
                </Trans>
              )}
              {battle.isFunded ? (
                <>
                  {battle.percentPaid < 1
                    ? ` ${(battle.percentPaid * 100).toFixed(0)}%`
                    : ""}
                </>
              ) : (
                <>
                  {battle.percentPaid < 1
                    ? ` ${(battle.percentPaid * 100).toFixed(0)}%`
                    : ""}
                </>
              )}{" "}
              {battle.isFunded ? (
                <Trans id="battle.badge.battleCost">of the battle cost.</Trans>
              ) : (
                <Trans id="battle.badge.prize">of the prize.</Trans>
              )}
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      )}
    </div>
  );
};

export default BattleBadges;
