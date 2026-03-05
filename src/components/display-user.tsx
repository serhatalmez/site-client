"use client";
import { useAppStore } from "@/features/app/store";
import Verified from "@/icons/verified.svg";

import { Avatar, AvatarFallback, AvatarImage } from "facehash";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { useShallow } from "zustand/react/shallow";

import { LevelInfo } from "@/types/level";
import { LevelArea } from "./level-area";

const containerVariants = cva("flex items-center gap-2", {
  variants: {
    type: {
      vertical: "flex-col",
      horizontal: "items-center",
    },
    mobileBreak: {
      true: "max-lg:flex-col",
    },
  },
});

const avatarContainerVariants = cva("flex items-center gap-2", {
  variants: {},
});

const avatarImageVariants = cva("overflow-hidden", {
  variants: {
    rounded: {
      full: "rounded-full",
      sm: "rounded-sm",
      md: "rounded-md",
      lg: "rounded-lg",
      xl: "rounded-xl",
    },
    hasBorder: {
      true: "border",
    },
    borderColor: {
      "yellow-2": "border-yellow-2",
      "gray-800": "border-gray-800",
    },
    isClickable: {
      true: "cursor-pointer",
    },
  },
  compoundVariants: [
    {
      rounded: undefined,
      className: "rounded-full",
    },
  ],
});

const usernameContainerVariants = cva(
  "flex items-center min-w-0 gap-2 text-xs w-fit",
  {
    variants: {
      type: {
        vertical: "mt-3",
        horizontal: "",
      },
      usernameType: {
        col: "flex-col gap-2 mt-0",
        row: "",
      },
    },
  },
);

const usernameVariants = cva(
  "flex-1 truncate text-sm text-white overflow-hidden text-ellipsis whitespace-nowrap font-semibold tracking-normal",
  {
    variants: {
      isClickable: {
        true: "cursor-pointer",
      },
      maxWidth: {
        full: "max-w-[120px]",
      },
      mobileBreak: {
        true: "max-md:max-w-[50px]",
      },
    },
  },
);

type IShortUser = {
  id?: string;
  username?: string;
  avatar?: string;
  currentLevel?: LevelInfo;
  isAnon?: boolean;
  role?: string;
  placeholder?: boolean;
};

interface DisplayUserProps extends VariantProps<typeof containerVariants> {
  user: IShortUser;
  avatarOnly?: boolean;
  noLevel?: boolean;
  levelSize?: "sm";
  usernameType?: "col" | "row";
  avatarSize?: number;
  avatarRounded?: "full" | "sm" | "md" | "lg" | "xl";
  onClick?: () => void;
  extra?: React.ReactNode;
  borderColor?: "yellow-2" | "gray-800";
  truncateAt?: number;
  className?: string;
  avatar?: boolean;
  showLevel?: boolean;
  chatBadge?: boolean;
}

const DisplayUser = ({
  user,
  avatar = true,
  avatarOnly,
  noLevel,
  levelSize,
  type,
  usernameType,
  avatarSize,
  avatarRounded,
  onClick,
  extra,
  borderColor,
  truncateAt,
  className,
  mobileBreak,
  showLevel,
  chatBadge,
}: DisplayUserProps) => {
  const { me } = useAppStore(useShallow((state) => ({ me: state.me })));

  if (!user) return null;

  const isAnon = user.isAnon && me?.id !== user.id;
  const isClickable = onClick && !isAnon;

  return (
    <div className={cn(containerVariants({ type, mobileBreak }), className)}>
      <div className={avatarContainerVariants()}>
        {avatar && user.avatar && user.username && (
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
              className={cn(
                avatarImageVariants({
                  rounded:
                    (avatarRounded as "full" | "sm" | "md" | "lg" | "xl") ||
                    "full",
                  hasBorder: !!borderColor,
                  borderColor: borderColor as
                    | "yellow-2"
                    | "gray-800"
                    | undefined,
                  isClickable,
                }),
              )}
            />
            <AvatarFallback name={user.username} />
          </Avatar>
        )}
      </div>

      {!avatarOnly && (
        <>
          <div
            className={cn(usernameContainerVariants({ type, usernameType }))}
            style={{ maxWidth: truncateAt }}
          >
            {chatBadge &&
            ["ADMINISTRATOR", "MODERATOR", "OWNER"].includes(user.role || "") &&
            !isAnon ? (
              <Verified
                className={cn(
                  "size-4 shrink-0",
                  user.role === "MODERATOR" && "text-green-2",
                  user.role === "ADMINISTRATOR" && "text-yellow-2",
                  user.role === "OWNER" && "text-red-2",
                )}
              />
            ) : (
              !noLevel &&
              user.currentLevel &&
              !isAnon &&
              !user.placeholder && (
                <LevelArea
                  level={user.currentLevel.level}
                  rank={user.currentLevel.tier}
                  role={user.role}
                  size={levelSize}
                  showLevel={showLevel}
                  className="bg-transparent! bg-[linear-gradient(180deg,rgba(0%,0%,0%,0%)_0%,rgba(0%,0%,0%,0%)_100%)]! p-0!"
                />
              )
            )}
            <span
              className={cn(
                usernameVariants({
                  isClickable,
                  maxWidth: "full",
                  mobileBreak: true,
                }),
              )}
              onClick={isAnon ? undefined : onClick}
            >
              {user.username}
            </span>
          </div>
          {extra}
        </>
      )}
    </div>
  );
};

export default DisplayUser;
