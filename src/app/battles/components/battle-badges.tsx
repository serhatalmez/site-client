import { Trans } from "@lingui/react/macro";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { BattleMode } from "@/features/battles/constants";
import type { CaseBattleInterface } from "@/features/battles/types";
import BattleCursed from "@/icons/battle_cursed.svg";
import Bolt from "@/icons/bolt.svg";
import Clover from "@/icons/clover.svg";
import DiscountIcon from "@/icons/discount.svg";
import Logo from "@/icons/logo.svg";
import PortionIcon from "@/icons/portion.svg";
import TierLocked from "@/icons/tier_locked.svg";
import Warning from "@/icons/warning.svg";
import { cn } from "@/lib/utils";

const baseClass = "flex items-center justify-center rounded-full p-1.5";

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
              <div className={cn(baseClass, "bg-blue-4")}>
                <Bolt className="size-3.5 fill-primary text-primary-light" />
              </div>
            </TooltipTrigger>
            <TooltipContent>
              <Trans id="battle.badge.fastSpin">Fast Spin</Trans>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      )}

      {battle.isPrivate && (
        <TooltipProvider delayDuration={0}>
          <Tooltip>
            <TooltipTrigger>
              <div className={cn(baseClass, "bg-red-4")}>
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
              <div className={cn(baseClass, "bg-purple-1/20")}>
                <BattleCursed className="size-3.5 text-purple-2" />
              </div>
            </TooltipTrigger>
            <TooltipContent>
              <Trans id="battle.badge.cursed">Cursed Mode</Trans>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      )}
      {battle.battleMode === BattleMode.TERMINAL && (
        <TooltipProvider delayDuration={0}>
          <Tooltip>
            <TooltipTrigger>
              <div className={cn(baseClass, "bg-yellow-4")}>
                <Warning className="size-3.5 text-primary" />
              </div>
            </TooltipTrigger>
            <TooltipContent>
              <Trans id="battle.badge.terminal">Terminal Mode</Trans>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      )}
      {battle.battleMode === BattleMode.JACKPOT && (
        <TooltipProvider delayDuration={0}>
          <Tooltip>
            <TooltipTrigger>
              <div className={cn(baseClass, "bg-green-4")}>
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
              <div className={cn(baseClass, "bg-primary")}>
                <Logo className="text-primary-light size-3.5" />
              </div>
            </TooltipTrigger>
            <TooltipContent>
              <Trans id="battle.badge.goldenSpin">Gold Spin</Trans>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      )}
      {battle.isFunded && (
        <TooltipProvider delayDuration={0}>
          <Tooltip>
            <TooltipTrigger>
              <div className="flex items-center gap-1.5 rounded-full bg-[#15324D] p-1.5">
                <PortionIcon className="size-full text-[#47A6FF]" />
                <div className="text-xs font-medium text-[#47A6FF]">
                  {(battle.percentFunded * 100).toFixed(0)}%
                </div>
              </div>
            </TooltipTrigger>
            <TooltipContent>
              <Trans id="battle.badge.sponsored">
                Sponsored Mode, some user paid
              </Trans>{" "}
              {(battle.percentFunded * 100).toFixed(0)}%{" "}
              <Trans id="battle.badge.battleCost">of the battle cost.</Trans>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      )}
      {battle.percentPaid < 1 && (
        <TooltipProvider delayDuration={0}>
          <Tooltip>
            <TooltipTrigger>
              <div className="flex items-center gap-1.5 rounded-full bg-[#15324D] p-1.5">
                <DiscountIcon className="size-3.5 text-[#47A6FF]" />
                <span className="text-xs font-semibold text-[#47A6FF]">
                  {battle.percentPaid < 1
                    ? `${(100 - battle.percentPaid * 100).toFixed(0)}%`
                    : "No Discount"}
                </span>
              </div>
            </TooltipTrigger>
            <TooltipContent>
              <Trans id="battle.badge.discount">
                Discount Mode, you will receive
              </Trans>
              <>
                {battle.percentPaid < 1
                  ? ` ${(battle.percentPaid * 100).toFixed(0)}%`
                  : ""}
              </>{" "}
              <Trans id="battle.badge.prize">of the prize.</Trans>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      )}
    </div>
  );
};

export default BattleBadges;
