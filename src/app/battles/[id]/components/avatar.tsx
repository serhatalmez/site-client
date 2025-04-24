import Image from "next/image";
import React, { useMemo } from "react";
import AnimatedNumber from "@/components/animated-number";
import { LevelArea } from "@/components/level-area";
import { Icons } from "@/constants/icons";
import {
  BattleTeamColors,
  EBattlePlayerMode,
} from "@/features/battles/constants";
import type { IBattleUser } from "@/features/battles/types";
import { cn } from "@/lib/utils";
import { XpToLevel } from "@/utils/xp-to-level";
import botToName from "@/utils/bot-to-name";
import { getPlayerModeColor, getPriceColor } from "../../utils/color-utils";
import { useDeviceSize } from "@/features/app/hooks/useMobile";

const Avatar: React.FC<AvatarProps> = ({
  user,
  totalWon = 0,
  seat,
  playerMode,
  isPostGame,
}) => {

  const playerModeToColor = useMemo(() => getPlayerModeColor(playerMode, seat), [seat, playerMode]);
  const priceColor = useMemo(() => getPriceColor(playerMode, seat), [seat, playerMode]);

  const { isMobile } = useDeviceSize();


  return (
    <div
      className={cn(
        "flex items-center 1 relative w-full h-full ",
      )}
    >
      {/* Content wrapper with strict width controls */}
      <div className="flex h-8 w-full items-center gap-3 max-md:h-32 max-md:flex-col">
        {/* Avatar - fixed width */}
        <div className="flex shrink-0 items-center justify-between rounded-md bg-gray-main">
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
            <div className="flex size-8 shrink-0 items-center justify-center rounded border border-gray-secondary bg-dark-4">
              <span className="text-base font-semibold text-light-4">?</span>
            </div>
          )}
        </div>
        {/* Calculate space for AnimatedNumber + add buffer */}
        <div className="flex w-full grow items-center gap-1 overflow-hidden max-md:flex-col md:truncate">
          {user?.displayName && (
            <div className="shrink-0">
              <LevelArea
                level={XpToLevel(user?.xp || 0)}
                rank={user?.isBot ? "Gladiator" : user?.currentLevel?.Tier}
                role={user?.isBot ? "BOT" : user?.role}
                useRank
                size={isMobile ? "sm" : "default"}
              />
            </div>
          )}
          <span
            className={cn(
              "justify-center md:justify-start flex overflow-hidden text-ellipsis font-small text-sm md:font-medium md:text-md w-full text-center",
              user?.displayName ? "text-white" : "text-foreground",
            )}
          >
            {user?.isBot
              ? botToName(seat)
              : user?.displayName || "Waiting for player..."}
          </span>
        </div>

        {/* AnimatedNumber with fixed position and no flex influence */}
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
