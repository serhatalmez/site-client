import { memo, useMemo } from "react";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  BattleModeColors,
  BattleModeIcons,
  EBattleMode,
  EBattlePlayerMode,
} from "@/features/battles/constants";
import type {
  CaseBattleInterface,
  DetailedBattleUserInterface,
} from "@/features/battles/types";
import BattleCursed from "@/icons/battle_cursed.svg";
import Bolt from "@/icons/bolt.svg";
import Clover from "@/icons/clover.svg";
import DiscountIcon from "@/icons/discount.svg";
import Logo from "@/icons/logo.svg";
import PortionIcon from "@/icons/portion.svg";
import TierLocked from "@/icons/tier_locked.svg";
import Warning from "@/icons/warning.svg";
import { cn } from "@/lib/utils";

import BattleUser from "./battle-user";

const BattleUsers = memo(
  ({
    battle,
    users,
    newSlots,
    isHistory,
  }: {
    battle: CaseBattleInterface;
    users: DetailedBattleUserInterface[];
    newSlots: number;
    isHistory?: boolean;
  }) => {
    const Icon =
      BattleModeIcons[battle.battleMode as keyof typeof BattleModeIcons];
    const colorText =
      BattleModeColors[battle.battleMode as keyof typeof BattleModeColors];
    const formattedUsers = useMemo(() => {
      return Array.from(
        { length: newSlots },
        (_, index) =>
          users.find((user) => user.seat === index) || {
            id: `empty-${index}`,
            seat: index,
          },
      ) as DetailedBattleUserInterface[];
    }, [users, newSlots]);

    if (!battle) return null;

    return (
      <div className="flex flex-col gap-4 md:gap-6">
        {/* Game mode and tags section */}
        <div className="flex items-center justify-start gap-2 md:gap-4">
          <div className={cn("flex items-center gap-2", colorText)}>
            {/* <Icon
                className={cn("size-4", isHistory && "text-[#5A6071]")}
              /> */}
            <span
              className={cn(
                "text-sm font-bold capitalize text-white md:text-base",
                isHistory && "text-[#5A6071]",
              )}
            >
              {battle.battleMode === EBattleMode.JACKPOT
                ? battle.userMode === EBattlePlayerMode.TWO_V_TWO
                  ? "Team"
                  : "Normal"
                : battle.battleMode.charAt(0).toUpperCase() +
                  battle.battleMode.slice(1).toLowerCase()}
            </span>
          </div>

          <div className="flex items-center   gap-1 md:gap-2">
            {battle.isFastSpin && (
              <TooltipProvider delayDuration={0}>
                <Tooltip>
                  <TooltipTrigger>
                    <div className="flex items-center justify-center rounded-full bg-yellow-4 p-2">
                      <Bolt className="size-3.5 fill-yellow-2 text-yellow-2" />
                    </div>
                  </TooltipTrigger>
                  <TooltipContent>Fast Spin</TooltipContent>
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
                  <TooltipContent>Private Battle</TooltipContent>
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
                  <TooltipContent>Cursed Mode</TooltipContent>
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
                  <TooltipContent>Terminal Mode</TooltipContent>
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
                  <TooltipContent>Jackpot Mode</TooltipContent>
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
                  <TooltipContent>Gold Spin</TooltipContent>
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
                    {battle.isFunded
                      ? "Sponsored Mode, some user paid"
                      : "Discount Mode, you will receive"}{" "}
                    {battle.isFunded ? (
                      <>
                        {battle.percentPaid < 1
                          ? `${(battle.percentPaid * 100).toFixed(0)}%`
                          : ""}
                      </>
                    ) : (
                      <>
                        {battle.percentPaid < 1
                          ? `${(battle.percentPaid * 100).toFixed(0)}%`
                          : ""}
                      </>
                    )}{" "}
                    {battle.isFunded
                      ? " of the battle cost."
                      : " of the prize."}
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            )}
          </div>
        </div>

        {/* Players section */}
        <div className="flex items-center gap-3">
          {formattedUsers.map((user, index) => (
            <BattleUser
              key={`battle-${battle.id}-avatar-${index}`}
              user={user}
              battle={battle}
              index={index}
              totalUsers={formattedUsers.length}
            />
          ))}
        </div>
      </div>
    );
  },
);

BattleUsers.displayName = "BattleUsers";
export default BattleUsers;
