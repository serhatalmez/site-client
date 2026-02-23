import Image from "next/image";

import {
  getPlayerModeTieStyles,
  getPlayerModeTileColor,
} from "@/app/battles/utils/color-utils";
import { LevelArea } from "@/components/level-area";
import type { BattlePlayerMode } from "@/features/battles/constants";
import type { TieBreakerUserInterface } from "@/features/battles/types";
import { cn } from "@/lib/utils";
import { formatName } from "@/utils/format-name";

import UserAvatar from "@/components/user-avatar";
import { TILE_WIDTH } from "./og-post-game";

export interface TieBreakerUserProps {
  user: TieBreakerUserInterface;
  mode: BattlePlayerMode;
  displayWinner: boolean;
  ref?: React.Ref<HTMLDivElement>;
}

const TieBreakerUser = ({
  user,
  mode,
  displayWinner,
  ref,
}: TieBreakerUserProps) => {
  return (
    <div
      ref={ref}
      className={cn(
        "flex h-[72px] w-[120px] items-center justify-center relative align-middle",
        getPlayerModeTieStyles(mode, user.seat),
      )}
      style={{
        width:
          user.repeatCount > 1
            ? `${TILE_WIDTH * user.repeatCount}px`
            : `${TILE_WIDTH}px`,
      }}
    >
      <div
        className={cn(
          "absolute z-20 h-full w-full border-b-2 border-transparent transition-all",
          getPlayerModeTieStyles(mode, user.seat),
        )}
        style={{
          boxShadow:
            user.isWinner && displayWinner
              ? `0px 0px 32px 10px ${getPlayerModeTileColor(mode, user.seat)}80`
              : "none",
          filter:
            user.isWinner && displayWinner
              ? "blur(0px) brightness(1.4)"
              : "blur(0px) brightness(1)",
        }}
      />

      <div className="z-50 flex items-center gap-3">
        <UserAvatar
          imageSrc={user.avatar}
          alt="Avatar"
          size={32}
          className="size-8 animate-fade-in rounded-full"
        />

        {displayWinner && user.isWinner && (
          <div className="flex min-w-0 max-w-full shrink animate-fade-in items-center gap-2 overflow-hidden text-sm font-semibold text-black">
            <div className="max-w-[80px] truncate">
              {user && formatName(user.seat, user.id, user.username)}
            </div>
            <div className="flex-none shrink-0">
              <LevelArea
                level={user.currentLevel.level || 0}
                rank={user.currentLevel.tier}
                role={user.role === "BOT" ? "BOT" : user.role}
                size={"sm"}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TieBreakerUser;
