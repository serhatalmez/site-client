"use client";
import Image from "next/image";
import { twMerge } from "tailwind-merge";

import type { LevelTier } from "@/constants/level";

import { LevelArea } from "./level-area";

type IShortUser = {
  username?: string;
  avatar?: string;
  currentLevel?: {
    Level: number;
    Tier: LevelTier;
  };
  isAnon?: boolean;
  role?: string;
};

const DisplayUser = ({
  user,
  avatarOnly,
  noLevel,
  levelSize,
  type,
  usernameType,
  avatarSize,
  avatarRounded,
  onClick,
  borderColor,
  extra,
  truncateAt,
  usernameClassName,
  className,
  nameRankClassName,
}: {
  user: IShortUser;
  avatarOnly?: boolean;
  noLevel?: boolean;
  levelSize?: "sm" | "sidebar";
  type?: "vertical" | "horizontal";
  usernameType?: "col" | "row";
  avatarSize?: number;
  avatarRounded?: string;
  onClick?: () => void;
  extra?: React.ReactNode;
  borderColor?: "yellow-2" | "gray-800";
  truncateAt?: number;
  usernameClassName?: string;
  className?: string;
  nameRankClassName?: string;
}) => {
  if (!user) return null;

  return (
    <div
      className={twMerge(
        "flex items-center gap-2",
        type === "vertical" && "flex-col",
        className,
      )}
    >
      {user.avatar && user.username && (
        <Image
          src={
            user.avatar ??
            "https://cdn.csgold.bet/assets/v2/battle/bot-profile.svg"
          }
          alt={user.username}
          width={avatarSize || 32}
          height={avatarSize || 32}
          className={twMerge(
            "overflow-hidden",
            borderColor && `border border-${borderColor}`,
            avatarRounded ? `rounded-${avatarRounded}` : "rounded-md",
            onClick && "cursor-pointer",
          )}
          onClick={onClick}
        />
      )}
      {!avatarOnly && (
        <div className="flex min-w-0 flex-col">
          <div
            className={twMerge(
              "flex items-center min-w-0 gap-2 text-xs w-fit",
              type === "vertical" && "mt-3",
              usernameType === "col" && "flex-col gap-1 mt-0",
              nameRankClassName,
            )}
            style={{ maxWidth: truncateAt }}
          >
            <span
              className={twMerge(
                "flex-1 truncate text-sm text-white overflow-hidden text-ellipsis whitespace-nowrap font-semibold",
                "max-w-[120px] max-md:max-w-[50px]",
                onClick && "cursor-pointer",
                usernameClassName,
              )}
              onClick={onClick}
            >
              {user.username}
            </span>
            {!noLevel && user.currentLevel && !user.isAnon && (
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
