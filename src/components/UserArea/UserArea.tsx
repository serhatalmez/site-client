import Image from "next/image";
import React from "react";

import { IMinUser, IUser } from "@/features/user/types";

import "@/components/UserArea/UserArea.scss";
import { getProgressPercentage } from "@/utils/level";

const UserArea = ({
  triggerable,
  userData,
  hideName = false,
  
}: UserAreaProps) => {
  const handleUserClick = () => {};

  const levelProgressPercent = getProgressPercentage(userData.xp);

  return (
    <div className={`user-area ${triggerable ? "hover-eff" : ""}`}>
      <div className="user-pp" onClick={handleUserClick}>
        <div className="clipper">
          <svg viewBox="0 0 36 36" className="clip-fill">
            <path
              className="circle"
              strokeDasharray={`${levelProgressPercent}, 100`}
              d="
                M18 2.0845
                a 15.9155 15.9155 0 0 1 0 31.831
                a 15.9155 15.9155 0 0 1 0 -31.831"
            />
          </svg>
        </div>
        <Image
          width={96}
          height={96}
          src={userData.avatar}
          className="p-3 avatar"
          alt="User Avatar"
        />
      </div>
      {!hideName && (
        <div className="user-name" onClick={handleUserClick}>
          {userData.displayName}
        </div>
      )}
    </div>
  );
};

interface UserAreaProps {
  triggerable: boolean;
  userData: IMinUser | IUser;
  hideName?: boolean;
}

export { UserArea };
