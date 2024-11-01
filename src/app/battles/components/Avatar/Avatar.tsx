import React from "react";
import "./Avatar.scss";
import { IBattleUser } from "@/features/battles/types";
import Image from "next/image";
import ChipsIcon from "@/assets/icons/coin.svg";
import Loader from "@/app/battles/components/Loader/Loader";

interface AvatarProps {
  user?: IBattleUser;
  type?: string;
  total_won?: string;
}

const Avatar: React.FC<AvatarProps> = ({ user, type, total_won }) => {
  total_won = total_won || "0.00";

  return (
    <div className={`spinner-avatar-holder ${type}`}>
      {user ? (
        <>
          <div>
            <div className="scoped-avatar">
              {user ? (
                user.id.includes("bot") ? (
                  <div>BOT</div>
                ) : (
                  <Image
                    src={user.avatar}
                    alt="Avatar"
                    className="avatar"
                    width={32}
                    height={32}
                  />
                )
              ) : (
                <Loader type="list" />
              )}
              {/*<Image*/}
              {/*  src={user.avatar ? user.avatar : ""}*/}
              {/*  alt="Avatar"*/}
              {/*  className="avatar"*/}
              {/*  width={32}*/}
              {/*  height={32}*/}
              {/*/>*/}
            </div>
            <div className="avatar-info">
              <span>{user.displayName}</span>
              {type !== "drops-header" && (
                <span className="gradient-primary price">
                  <ChipsIcon />
                  {total_won}
                </span>
              )}
            </div>
          </div>
          {type === "drops-header" && (
            <span className="gradient-primary price">
              <ChipsIcon />
              {total_won}
            </span>
          )}
        </>
      ) : (
        <div className="loading">
          <div className="scoped-avatar">
            <div className="loader"></div>
          </div>
          <div className="info">
            <span>Waiting for player...</span>
            {type !== "drops-header" && (
              <span className="price gradient-primary">
                <ChipsIcon />
                0.00
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Avatar;
