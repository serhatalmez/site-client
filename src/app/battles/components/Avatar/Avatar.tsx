import "./Avatar.scss";

import Image from "next/image";
import React from "react";

import Loader from "@/app/battles/components/Loader/Loader";
import ChipsIcon from "@/assets/icons/coin.svg";
import type { IBattleUser } from "@/features/battles/types";

const Avatar: React.FC<AvatarProps> = ({ user, total_won }) => {
  total_won = total_won || "0.00";

  return (
    <div className="spinner-avatar-holder flex items-center gap-4 text-white">
      {user ? (
        <div className="flex items-center">
          <div className="flex items-center justify-between rounded-full border border-gold-main">
            {user ? (
              (user.id.includes("bot") && <div>BOT</div>) || (
                <Image
                  src={user.avatar}
                  alt="Avatar"
                  className="size-8 rounded-full"
                  width={48}
                  height={48}
                />
              )
            ) : (
              <Loader type="list" />
            )}
          </div>
          <div className="flex flex-col gap-2">
            <span>{user.displayName}</span>

            <span className="gradient-primary price">
              <ChipsIcon />
              {total_won}
            </span>
          </div>
        </div>
      ) : (
        <div>
          <div className="">
            <div className="loader" />
          </div>
          <div className="info">
            <span>Waiting for player...</span>

            <span className="price gradient-primary">
              <ChipsIcon />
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
  total_won?: string;
}

export default Avatar;
