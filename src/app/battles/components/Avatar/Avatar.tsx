import Image from "next/image";
import React from "react";

import Loader from "@/app/battles/components/Loader/Loader";
import AnimatedNumber from "@/components/animated-number";
import { LevelArea } from "@/components/LevelArea";
import { Icons } from "@/constants/icons";
import type { IBattleUser } from "@/features/battles/types";
import { commafy } from "@/utils/commafy";

const Avatar: React.FC<AvatarProps> = ({ user, total_won, seat }) => {
  total_won = total_won || 0;

  return (
    <div className="flex items-center gap-4 text-white ">
      {user ? (
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-between rounded-full">
            {user ? (
              <Image
                src={
                  user.avatar
                    ? user.avatar
                    : `/assets/v2/battle/bot-${seat}.webp`
                }
                alt="Avatar"
                className="size-10 rounded-full"
                width={48}
                height={48}
              />
            ) : (
              <Loader type="list" />
            )}
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1">
              <span className="font-thin">{user.displayName}</span>
              <LevelArea size={"sm"} level={user.xp} />
            </div>

            <span className="flex items-center gap-1 text-gold-main">
              <Icons.Coin />
              <AnimatedNumber value={total_won} formatter={commafy} />
            </span>
          </div>
        </div>
      ) : (
        <div className="flex items-center gap-2">
          <div className="">
            <div className="loader" />
          </div>
          <div className="info">
            <span>Waiting for player...</span>

            <span className="flex items-center gap-1 text-gold-main">
              <Icons.Coin />
              0.00
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

interface AvatarProps {
  user?: IBattleUser;
  total_won?: number;
  seat: number;
}

export default Avatar;
