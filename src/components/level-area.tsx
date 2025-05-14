import type { VariantProps } from "class-variance-authority";
import { cva } from "class-variance-authority";
import Image from "next/image";
import React from "react";

import type { LevelTier } from "@/constants/level";

const levelAreaVariants = cva(
  "flex items-center justify-center rounded-[4px] font-bold",
  {
    variants: {
      variant: {
        default: "border border-gray-b bg-dark-1 text-white",
        gladiator: "border border-[#554530] bg-[#3a3021] text-[#EFBB6F]",
        archer: "border border-[#562F1F] bg-[#371e13] text-[#B0532E]",
        centurion: "border border-[#384521] bg-[#1a2110] text-[#ABCC79]",
        senator: "border border-[#1B2950] bg-[#141d39] text-[#1C4BCE]",
        amethyst: "border border-[#501811] bg-[#2f0e0a] text-[#D33F44]",
        emperor: "border border-[#5B585B] bg-[#363536] text-[#BBBBBB]",
        moderator: "border border-gray-b bg-dark-1 text-[#00B2FF]",
        administrator: "border border-gray-b bg-dark-1 text-gold-light-1",
        owner: "border border-gray-b bg-dark-1 text-gold-light-1",
        bot: "border border-gray-b bg-dark-1 text-gold-light-1",
      },
      size: {
        default: "gap-1.5 px-2 py-0.5 text-sm",
        sm: "gap-1 px-1.5 py-0.5 text-[10px]",
        sidebar: "text-md !size-10",
        rewards: "gap-1 px-2 py-1 text-sm ",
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
  useRank?: boolean;
  role?: string;
}

const LevelArea = React.forwardRef<HTMLDivElement, LevelAreaProps>(
  ({ className, size, level, rank, useRank, role, ...props }, ref) => {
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
        {useRank && rank && !isStaff && (
          <>
            {size === "sm" ? (
              <Image
                className={"h-[9px] w-[8px]"}
                src={`/assets/${rank.toLowerCase()}.webp`}
                alt={rank}
                width={8}
                height={9}
              />
            ) : (
              <div className={"flex size-[18px] items-center justify-center"}>
                <Image
                  className={"h-[16px] w-[13px]"}
                  src={`/assets/${rank.toLowerCase()}.webp`}
                  alt={rank}
                  width={13}
                  height={16}
                />
              </div>
            )}
          </>
        )}
        {!isStaff ? (
          <span>{role?.toLowerCase() === "bot" ? "Bot" : `${level}`}</span>
        ) : (
          <span className="capitalize">
            {role?.toLowerCase() === "administrator"
              ? "Admin"
              : role?.toLowerCase()}
          </span>
        )}
      </div>
    );
  },
);

LevelArea.displayName = "LevelArea";

export { LevelArea };
