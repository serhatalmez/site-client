import type { VariantProps } from "class-variance-authority";
import { cva } from "class-variance-authority";
import Image from "next/image";
import React from "react";

import type { LevelTier } from "@/constants/level";

const levelAreaVariants = cva(
  "flex items-center justify-center rounded-[4px] font-semibold",
  {
    variants: {
      variant: {
        default: "border border-gray-b bg-dark-1 text-white",
        gladiator:
          "border-l-2 border-[#EFBB6F] bg-[linear-gradient(90deg,_#554530_0%,_#3a3021_100%)] text-[#EFBB6F]",
        archer:
          "border-l-2 border-[#B0532E] bg-[linear-gradient(90deg,_#562F1F_0%,_#371e13_100%)] text-[#B0532E]",
        centurion:
          "border-l-2 border-[#ABCC79] bg-[linear-gradient(90deg,_#384521_0%,_#1a2110_100%)] text-[#ABCC79]",
        senator:
          "border-l-2 border-[#1C4BCE] bg-[linear-gradient(90deg,_#1B2950_0%,_#141d39_100%)] text-[#1C4BCE]",
        amethyst:
          "border-l-2 border-[#F43138] bg-[linear-gradient(90deg,_#63181B_0%,_#411617_100%)] text-[#D33F44]",
        emperor:
          "border-l-2 border-[#BBBBBB] bg-[linear-gradient(90deg,_#5B585B_0%,_#363536_100%)] text-[#BBBBBB]",
        moderator:
          "border-l-2 border-[#00B2FF] bg-[linear-gradient(90deg,_#2E2E2E_0%,_#1C1C1C_100%)] text-[#00B2FF]",
        administrator:
          "border-l-2 border-[#FFD700] bg-[linear-gradient(90deg,_#2E2E2E_0%,_#1C1C1C_100%)] text-gold-light-1",
        owner:
          "border-l-2 border-[#FFD700] bg-[linear-gradient(90deg,_#2E2E2E_0%,_#1C1C1C_100%)] text-gold-light-1",
        bot: "border-l-2 border-[#FFD700] bg-[linear-gradient(90deg,_rgba(255,255,255,0.1)_0%,_rgba(255,255,255,0.05)_100%)] text-gold-light-1",
      },
      size: {
        default:
          "gap-1 px-1.5 py-0.5 text-[10px] md:gap-1.5 md:px-3 md:py-0.5 md:text-sm",
        sm: "gap-1 !border-l px-1 py-0.5  text-[10px] md:gap-1 md:px-2 md:text-[10px]",
        sidebar: "text-md !size-10",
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
                className={"h-[9px] min-w-[8px] items-center justify-center"}
                src={`/assets/${rank.toLowerCase()}.webp`}
                alt={rank}
                width={8}
                height={9}
              />
            ) : (
              <div className={"flex min-w-[13px] items-center justify-center"}>
                <Image
                  className={"h-[14px] w-[13px]"}
                  src={`/assets/${rank.toLowerCase()}.webp`}
                  alt={rank}
                  width={13}
                  height={14}
                />
              </div>
            )}
          </>
        )}
        {!isStaff ? (
          <span className="pt-px leading-none">
            {role?.toLowerCase() === "bot" ? "Bot" : `${level}`}
          </span>
        ) : (
          <span className="capitalize leading-none">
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
