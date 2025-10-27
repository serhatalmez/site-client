import Image from "next/image";
import { useEffect, useState } from "react";

import {
  getPlayerModeTieStyles,
  getPlayerModeTileColor,
} from "@/app/battles/utils/color-utils";
import { LevelArea } from "@/components/level-area";
import type { EBattlePlayerMode } from "@/features/battles/constants";
import type { TieBreakerUserInterface } from "@/features/battles/types";
import { cn } from "@/lib/utils";
import { formatName } from "@/utils/format-name";

import { TILE_WIDTH } from "./og-post-game";

export interface TieBreakerUserProps {
  user: TieBreakerUserInterface;
  mode: EBattlePlayerMode;
  displayWinner: boolean;
  ref?: React.Ref<HTMLDivElement>;
}

const TieBreakerUser = ({
  user,
  mode,
  displayWinner,
  ref,
}: TieBreakerUserProps) => {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setAnimate(true);
  }, []);

  return (
    <div
      ref={ref}
      className={cn(
        "flex h-[72px] w-[120px] items-center justify-center relative transition-all duration-300 align-middle",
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
          "absolute z-20 h-full w-0 border-b-2 transition-all duration-700 border-transparent",
          user.isWinner && displayWinner && animate && "w-[2000px]",
          getPlayerModeTieStyles(mode, user.seat),
        )}
        style={
          user.isWinner && displayWinner && animate
            ? {
                transitionTimingFunction: "cubic-bezier(0.65, 0, 0.35, 1)",
                boxShadow: `0px 0px 32px 10px ${getPlayerModeTileColor(mode, user.seat)}80`,
              }
            : {
                transitionTimingFunction: "cubic-bezier(0.65, 0, 0.35, 1)",
                boxShadow: "none",
              }
        }
      />

      <div
        className={cn(
          "absolute flex size-full items-center justify-center overflow-hidden opacity-20 z-10 transition-all duration-500 ease-in-out",
          user.isWinner && "z-[25]",
          user.isWinner && displayWinner && animate && "w-[600px]",
        )}
      >
        <div
          className="relative h-[120px] w-full"
          style={{
            background:
              "repeating-linear-gradient(120deg,transparent,transparent 10px,white 10px,white 20px)",
            mask: "radial-gradient(ellipse at center, black 30%, transparent 70%)",
            WebkitMask:
              "radial-gradient(ellipse at center, black 30%, transparent 70%)",
          }}
        ></div>
      </div>
      <div className="flex items-center gap-3">
        <Image
          src={
            user.avatar ||
            "https://cdn.csgold.bet/assets/v2/battle/bot-profile.svg"
          }
          alt="Avatar"
          width={32}
          height={32}
          className={cn(
            "z-10 size-8 rounded-md transition-all duration-300",
            user.isWinner && "z-[25]",
          )}
        />
        {displayWinner && user.isWinner && animate && (
          <div
            className={cn(
              "z-10 flex items-center gap-2 text-sm font-semibold text-light-1",
              user.isWinner && "z-[25]",
            )}
          >
            {user && formatName(user.seat, user.id, user.username)}
            <LevelArea
              level={user.currentLevel.Level || 0}
              rank={user.role === "BOT" ? "Gladiator" : user.currentLevel.Tier}
              role={user.role === "BOT" ? "BOT" : user.role}
              size={"sm"}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default TieBreakerUser;
