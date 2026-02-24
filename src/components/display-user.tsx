"use client";
import { useAppStore } from "@/features/app/store";
import Anon from "@/icons/anonymous.svg";
import Verified from "@/icons/verified.svg";
import { Avatar, AvatarFallback, AvatarImage } from "facehash";
import Image from "next/image";
import { twMerge } from "tailwind-merge";
import { cn } from "@/lib/utils";
import { useShallow } from "zustand/react/shallow";

import { LevelInfo } from "@/types/level";
import { LevelArea } from "./level-area";

type IShortUser = {
  id?: string;
  username?: string;
  avatar?: string;
  currentLevel?: LevelInfo;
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
  chatBadge,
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
  chatBadge?: boolean;
}) => {
  const { me } = useAppStore(useShallow((state) => ({ me: state.me })));

  if (!user) return null;

  const isAnon = user.isAnon && me?.id !== user.id;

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
        {user.avatar && user.username && !isAnon && (
          <Avatar
            onClick={onClick}
            style={{
              width: avatarSize || 24,
              height: avatarSize || 24,
            }}
          >
            <AvatarImage
              src={user.avatar}
              alt={user.username}
              width={avatarSize || 24}
              height={avatarSize || 24}
              className={twMerge(
                "overflow-hidden",
                borderColor && `border border-${borderColor}`,
                avatarRounded ? `rounded-${avatarRounded}` : "rounded-full",
                onClick && "cursor-pointer",
              )}
            />
            <AvatarFallback name={user.username} />
          </Avatar>
          // <Image
          //   src={
          //   }
          //   alt={user.username}
          //   width={avatarSize || 32}
          //   height={avatarSize || 32}
          //   className={twMerge(
          //     "overflow-hidden",
          //     borderColor && `border border-${borderColor}`,
          //     avatarRounded ? `rounded-${avatarRounded}` : "rounded-md",
          //     onClick && "cursor-pointer",
          //   )}
          //   onClick={onClick}
          // />
        )}
        {chatBadge && ["ADMINISTRATOR", "MODERATOR", "OWNER"].includes(user.role || "") && !isAnon ? (
          <Verified className={cn(
            "size-[18px] shrink-0",
            user.role === "MODERATOR" && "text-green-1",
            user.role === "ADMINISTRATOR" && "text-yellow-1",
            user.role === "OWNER" && "text-red-1"
          )} />
        ) : (
          !noLevel && user.currentLevel && !isAnon && !user.placeholder && (
            <LevelArea
              level={user.currentLevel.level}
              rank={user.currentLevel.tier}
              role={user.role}
              size={levelSize}
              showLevel={showLevel}
              className="!bg-transparent !bg-[linear-gradient(180deg,_rgba(0%,_0%,_0%,_0%)_0%,_rgba(0%,_0%,_0%,_0%)_100%)] !p-0"
            />
          )
        )}
        {isAnon && (
          <div
            className="flex aspect-square items-center justify-center rounded bg-gradient-to-b from-[#41485E] to-[#202430]"
            style={{
              width: avatarSize || 32,
            }}
          >
            <Anon style={{ width: (avatarSize || 32) - 12 }} />
          </div>
        )}
      </div>

      {!avatarOnly && (
        <div className="flex min-w-0 flex-col">
          <div
            className={twMerge(
              "flex items-center min-w-0 gap-1 text-xs w-fit",
              type === "vertical" && "mt-3",
              usernameType === "col" && "flex-col gap-1 mt-0",
              nameRankClassName,
            )}
            style={{ maxWidth: truncateAt }}
          >
            <span
              className={twMerge(
                "flex-1 truncate text-sm text-white overflow-hidden text-ellipsis whitespace-nowrap font-semibold tracking-normal",
                "max-w-[120px] max-md:max-w-[50px]",
                onClick && !isAnon && "cursor-pointer",
                usernameClassName,
              )}
              onClick={isAnon ? undefined : onClick}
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
