import type { VariantProps } from "class-variance-authority";
import { cva } from "class-variance-authority";
import Image from "next/image";
import React from "react";

import type { LevelTier } from "@/features/app/constants/level";
import { cn } from "@/lib/utils";

const levelAreaVariants = cva(
  "group/rank flex cursor-pointer items-center justify-center font-semibold",
  {
    variants: {
      variant: {
        default: "border border-gray-b bg-dark-1 text-white",
        iron: "text-[#998D8B]",
        bronze: "text-[#CD7F32]",
        silver: "text-[#C7C7FF]",
        gold: "text-[#FFCA2C]",
        platinum: "text-[#84F3FF]",
        sapphire: "text-[#434DFF]",
        emerald: "text-[#23FE73]",
        ruby: "text-[#FF5255]",
        amethyst: "text-[#BB3AFF]",
        obsidian: "text-[#7B57FF]",
        ether: "text-[#37AEFF]",
        atlas: "text-[#FF621E]",
        moderator: "text-[#00B2FF]",
        administrator: "text-gold-light-1",
        owner: "text-gold-light-1",
        bot: "text-gold-light-1",
      },
      size: {
        default: "rounded-lg",
        sm: "rounded-md",
        md: "rounded-md",
      },
    },
    defaultVariants: {
      size: "default",
    },
  },
);
interface LevelAreaProps
  extends
    React.ButtonHTMLAttributes<HTMLDivElement>,
    VariantProps<typeof levelAreaVariants> {
  level: number;
  size?: "sm" | "md" | "default";
  rank?: LevelTier;
  showLevel?: boolean;
  role?: string;
}

const LevelArea = React.forwardRef<HTMLDivElement, LevelAreaProps>(
  ({ className, size, level, rank, role, showLevel, ...props }, ref) => {
    role = "USER";

    const isStaff =
      role &&
      ["ADMINISTRATOR", "OWNER", "MODERATOR", "BOT"].includes(
        role.toUpperCase(),
      );

    return (
      <div
        className={levelAreaVariants({
          size,
          className,
          variant:
            role && isStaff
              ? (role.toLowerCase() as LevelAreaProps["variant"])
              : (rank?.toLowerCase() as LevelAreaProps["variant"]),
        })}
        ref={ref}
        {...props}
      >
        <div
          className={cn(
            "relative flex size-5 items-center justify-center",
            size === "sm" && "size-3",
            size === "md" && "size-4",
            showLevel && "w-auto gap-1 px-1.5",
            size === "sm" && showLevel && "px-1",
          )}
        >
          {(!isStaff && rank && (
            <>
              <Image
                className={cn(
                  !showLevel &&
                    "opacity-100 group-hover/rank:opacity-0 transition-opacity",
                )}
                src={`/assets/ranks/${level}.webp`}
                alt={rank}
                width={18}
                height={18}
                objectFit="contain"
              />
              {(!showLevel && (
                <p
                  className={cn(
                    "absolute text-xs opacity-0 transition-opacity group-hover/rank:opacity-100",
                    size === "sm" && "text-[10px]",
                  )}
                >
                  {level}
                </p>
              )) || (
                <p className={cn("text-sm", size === "sm" && "text-xs")}>
                  {level}
                </p>
              )}
            </>
          )) || (
            <p
              className={cn(
                "text-sm leading-none tracking-normal",
                size === "sm" && "text-[10px]",
              )}
            >
              {role?.[0]}
            </p>
          )}
        </div>
      </div>
    );
  },
);

LevelArea.displayName = "LevelArea";

export { LevelArea };

