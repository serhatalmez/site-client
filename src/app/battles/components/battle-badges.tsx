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
import Dice from "@/icons/dice.svg";
import DiscountIcon from "@/icons/discount.svg";
import PortionIcon from "@/icons/portion.svg";
import TierLocked from "@/icons/tier_locked.svg";
import Warning from "@/icons/warning.svg";
import { cn } from "@/lib/utils";

const baseClass = "flex items-center justify-center rounded-full p-1";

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
              <div className={cn(baseClass, "bg-[#463D20] size-[22px]")}>
                <Bolt className="size-2.5 fill-primary text-yellow-2" />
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
              <div
                className={cn(
                  baseClass,
                  "size-[22px]",
                  "bg-[#4EFFF3]/10 shadow-[inset_0_1px_0px_rgba(78,_255,_243,_0.1)]",
                )}
              >
                <Dice className="text-[#4EFFF3] size-2.5" />
              </div>
            </TooltipTrigger>
            <TooltipContent>
              <Trans id="battle.badge.goldenSpin">Diamond Spin</Trans>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      )}
      {battle.isFunded && (
        <TooltipProvider delayDuration={0}>
          <Tooltip>
            <TooltipTrigger>
              <div className={cn(baseClass, "bg-[#15324D]")}>
                <PortionIcon className="size-3.5 text-[#47A6FF]" />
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
              <div className={cn(baseClass, "bg-[#15324D]")}>
                <DiscountIcon className="size-3.5 text-[#47A6FF]" />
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
