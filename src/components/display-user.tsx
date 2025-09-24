"use client";
import Image from "next/image";
import { twMerge } from "tailwind-merge";

import type { LevelTier } from "@/constants/level";
import Anon from "@/icons/anon.svg";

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
  placeholder?: boolean;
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
  mobileBreak,
  showLevel,
}: {
  user: IShortUser;
  avatarOnly?: boolean;
  noLevel?: boolean;
  levelSize?: "sm";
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
  mobileBreak?: boolean;
  showLevel?: boolean;
}) => {
  if (!user) return null;

  return (
    <div
      className={twMerge(
        "flex items-center gap-2",
        type === "vertical" && "flex-col",
        mobileBreak && "max-lg:flex-col",
        className,
      )}
    >
      <div className={twMerge("flex items-center gap-2", className)}>
        {user.avatar && user.username && !user.isAnon && (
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
        {!noLevel && user.currentLevel && !user.isAnon && !user.placeholder && (
          <LevelArea
            level={user.currentLevel.Level}
            rank={user.currentLevel.Tier}
            role={user.role}
            size={levelSize}
            showLevel={showLevel}
          />
        )}
        {user.isAnon && (
          <div className="flex size-8 rounded bg-gradient-to-b from-[#41485E] to-[#202430] p-2">
            <Anon className="size-4" />
          </div>
        )}
      </div>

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
                "flex-1 truncate text-sm text-white overflow-hidden text-ellipsis whitespace-nowrap font-semibold tracking-normal",
                "max-w-[120px]",
                onClick && !user.isAnon && "cursor-pointer",
                usernameClassName,
              )}
              onClick={user.isAnon ? undefined : onClick}
            >
              {user.username}
            </span>
          </div>
          {extra}
        </div>
      )}
    </div>
  );
};

export default DisplayUser;
