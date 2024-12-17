"use client";

import Image from "next/image";
import { twMerge } from "tailwind-merge";

import type { LevelTier } from "@/constants/level";

// import type { IMinUser } from "@/features/user/types";
import { LevelArea } from "./level-area";

type IShortUser = {
  displayName?: string;
  avatar?: string;
  currentLevel?: {
    Level: number;
    Tier: LevelTier;
  };
  role?: string;
};

const DisplayUser = ({
  user,
  avatarOnly,
  noLevel,
  levelSize,
  type,
  withDisplayName,
  withLevel,
  avatarSize,
  onClick,
  borderColor,
  extra,
}: {
  user: IShortUser;
  avatarOnly?: boolean;
  noLevel?: boolean;
  levelSize?: "sm" | "sidebar";
  type?: "vertical" | "horizontal";
  withDisplayName?: boolean;
  withLevel?: boolean;
  avatarSize?: number;
  onClick?: () => void;
  extra?: React.ReactNode;
  borderColor?: "gold-main" | "gray-800";
}) => {
  return (
    <div
      className={twMerge(
        "flex items-center gap-2",
        type === "vertical" && "flex-col",
      )}
    >
      {user.avatar && user.displayName && (
        <Image
          src={user.avatar}
          alt={user.displayName}
          width={avatarSize || 32}
          height={avatarSize || 32}
          className={twMerge(
            "overflow-hidden rounded-md",
            borderColor && ` border border-${borderColor}`,
          )}
          onClick={onClick}
        />
      )}

      {!avatarOnly && (
        <div className="flex flex-col">
          <div className="flex items-center gap-2 text-xs">
            <span className="text-sm font-semibold text-white">
              {user.displayName}
            </span>
            {!noLevel && user.currentLevel && (
              <LevelArea
                level={user.currentLevel.Level}
                rank={user.currentLevel.Tier}
                role={user.role}
                size={levelSize}
                useRank
              />
            )}
          </div>
          {extra}
        </div>
      )}
    </div>
  );
};

export default DisplayUser;
