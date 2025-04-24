import Image from "next/image";
import React, { useMemo } from "react";

import AnimatedNumber from "@/components/animated-number";
import { LevelArea } from "@/components/level-area";
import { Icons } from "@/constants/icons";
import { useDeviceSize } from "@/features/app/hooks/useMobile";
import type { EBattlePlayerMode } from "@/features/battles/constants";
import type { IBattleUser } from "@/features/battles/types";
import { cn } from "@/lib/utils";
import botToName from "@/utils/bot-to-name";
import { XpToLevel } from "@/utils/xp-to-level";

import { getPlayerModeColor, getPriceColor } from "../../utils/color-utils";

const Avatar: React.FC<AvatarProps> = ({
  user,
  totalWon = 0,
  seat,
  playerMode,
  isPostGame,
}) => {
  const playerModeToColor = useMemo(
    () => getPlayerModeColor(playerMode, seat),
    [seat, playerMode],
  );
  const priceColor = useMemo(
    () => getPriceColor(playerMode, seat),
    [seat, playerMode],
  );

  const { isMobile } = useDeviceSize();

  return (
    <div className={cn("flex items-center relative w-full h-full ")}>
      <div className="flex h-8 w-full items-center gap-3 max-md:h-32 max-md:flex-col">
        <div className="flex shrink-0 items-center justify-between rounded-md ">
          {user?.displayName ? (
            <Image
              src={
                user.avatar
                  ? user.avatar
                  : `https://cdn.csgold.bet/assets/v2/battle/bot-profile.svg`
              }
              alt="Avatar"
              className={cn(
                "size-full max-h-8 min-h-8 min-w-8 max-w-8 rounded border ",
                user && playerModeToColor,
              )}
              width={128}
              height={128}
            />
          ) : (
            <div className="flex flex-col items-center justify-center md:flex-row">
              <div className="flex size-8 shrink-0 items-center justify-center rounded border border-gray-secondary bg-dark-4">
                <span className="text-base font-semibold text-light-4">?</span>
              </div>
              <div
                className={cn(
                  "flex overflow-hidden text-ellipsis font-small text-sm md:font-medium md:text-md w-full text-center px-3 mt-3 md:mt-0",
                  user?.displayName ? "text-white" : "text-foreground",
                )}
              >
                Waiting for player...
              </div>
            </div>
          )}
        </div>
        <div
          className={cn(
            "flex w-full grow items-center gap-2 overflow-hidden justify-center md:justify-start",
            isMobile ? "flex-col-reverse" : "max-md:flex-col md:truncate",
          )}
        >
          {user?.displayName && (
            <LevelArea
              level={XpToLevel(user?.xp || 0)}
              rank={user?.isBot ? "Gladiator" : user?.currentLevel?.Tier}
              role={user?.isBot ? "BOT" : user?.role}
              useRank
              size={isMobile ? "sm" : "default"}
            />
          )}

          <div
            className={cn(
              "justify-center md:justify-start flex overflow-hidden text-ellipsis font-small text-sm md:font-medium md:text-md w-full text-center",
              user?.displayName ? "text-white" : "text-foreground",
            )}
          >
            {user?.isBot ? botToName(seat) : user?.displayName}
          </div>
        </div>

        {user?.displayName && (
          <div
            className={cn(
              "flex-shrink-0 flex items-center gap-1 h-[30px] bg-white/20 px-2 md:rounded max-md:w-full justify-center",
              priceColor,
            )}
          >
            {isPostGame || <Icons.Coin className="size-4" />}
            <div className="text-xs font-bold">
              <AnimatedNumber value={totalWon} />
            </div>
            {isPostGame && <span className="text-sm font-bold"> % </span>}
          </div>
        )}
      </div>
    </div>
  );
};

interface AvatarProps {
  user?: IBattleUser;
  totalWon?: number;
  seat: number;
  playerMode: EBattlePlayerMode;
  isPostGame?: boolean;
}

export default Avatar;
