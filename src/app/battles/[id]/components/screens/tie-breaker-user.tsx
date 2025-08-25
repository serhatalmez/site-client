import Image from "next/image";

import { getPlayerModeTieStyles } from "@/app/battles/utils/color-utils";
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
}

const TieBreakerUser = ({ user, mode, displayWinner }: TieBreakerUserProps) => {
  return (
    <div
      className={cn(
        "flex h-[72px] w-[120px] items-center justify-center relative overflow-hidden transition-all duration-300",
        getPlayerModeTieStyles(mode, user.seat),
        displayWinner &&
          user.isWinner &&
          "bg-gradient-to-r from-[#71E42A] to-[#3E7E17] shadow-[0px_0px_72px_10px_rgba(90,234,1,0.5)]",
      )}
      style={{
        width:
          user.repeatCount > 1 ? `${TILE_WIDTH * user.repeatCount}px` : "120px",
      }}
    >
      <div className="absolute z-0 flex size-full items-center justify-center overflow-hidden opacity-20">
        <div
          className="relative h-[120px] w-[240px]"
          style={{
            background:
              "repeating-linear-gradient(120deg,transparent,transparent 10px,white 10px,white 20px)",
            mask: "radial-gradient(ellipse at center, black 30%, transparent 70%)",
            WebkitMask:
              "radial-gradient(ellipse at center, black 30%, transparent 70%)",
          }}
        ></div>
      </div>
      <div className="flex items-center gap-1">
        <Image
          src={
            user.avatar ||
            "https://cdn.csgold.bet/assets/v2/battle/bot-profile.svg"
          }
          alt="Avatar"
          width={32}
          height={32}
          className={cn(
            "size-8 transition-all duration-300 rounded-md z-20",
            displayWinner &&
              user.isWinner &&
              "opacity-100 border-b-2 border-green-1",
          )}
        />
        {displayWinner && user.isWinner && (
          <div className="z-20 flex items-center gap-1 text-sm font-semibold text-light-1">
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
