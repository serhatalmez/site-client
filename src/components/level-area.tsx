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
        gladiator:
          "bg-[linear-gradient(90deg,_#554530_0%,_#3a3021_100%)] text-[#EFBB6F]",
        archer:
          "bg-[linear-gradient(90deg,_#562F1F_0%,_#371e13_100%)] text-[#B0532E]",
        centurion:
          "bg-[linear-gradient(90deg,_#384521_0%,_#1a2110_100%)] text-[#ABCC79]",
        senator:
          "bg-[linear-gradient(90deg,_#1B2950_0%,_#141d39_100%)] text-[#1C4BCE]",
        amethyst:
          "bg-[linear-gradient(90deg,_#63181B_0%,_#411617_100%)] text-[#D33F44]",
        emperor:
          "bg-[linear-gradient(90deg,_#5B585B_0%,_#363536_100%)] text-[#BBBBBB]",
        moderator:
          "bg-[linear-gradient(90deg,_#2E2E2E_0%,_#1C1C1C_100%)] text-[#00B2FF]",
        administrator:
          "bg-[linear-gradient(90deg,_#2E2E2E_0%,_#1C1C1C_100%)] text-gold-light-1",
        owner:
          "bg-[linear-gradient(90deg,_#2E2E2E_0%,_#1C1C1C_100%)] text-gold-light-1",
        bot: "bg-[linear-gradient(90deg,_rgba(255,255,255,0.1)_0%,_rgba(255,255,255,0.05)_100%)] text-gold-light-1",
      },
      size: {
        default: "rounded-lg p-1",
        sm: "rounded-md p-1",
      },
    },
    defaultVariants: {
      size: "default",
    },
  },
);
interface LevelAreaProps
  extends React.ButtonHTMLAttributes<HTMLDivElement>,
    VariantProps<typeof levelAreaVariants> {
  level: number;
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
            "relative flex size-4 items-center justify-center",
            size === "sm" && "size-3",
            showLevel && "w-auto gap-1 px-1.5",
            size === "sm" && showLevel && "px-1",
          )}
        >
          {(!isStaff && rank && (
            <>
              <Image
                className={cn(
                  "h-[14px] scale-[0.8]",
                  size === "sm" && "scale-[0.7]",
                  !showLevel &&
                    "opacity-100 group-hover/rank:opacity-0 transition-opacity",
                )}
                src={`/assets/${rank.toLowerCase()}.webp`}
                alt={rank}
                width={12}
                height={14}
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
