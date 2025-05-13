import type { VariantProps } from "class-variance-authority";
import { cva } from "class-variance-authority";
import Image from "next/image";
import React, { useMemo } from "react";

import type { LevelTier } from "@/constants/level";

const levelAreaVariants = cva(
  "flex items-center justify-center rounded font-semibold",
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
        bot: "border border-gray-b bg-white/10 text-gold-light-1",
      },
      size: {
        default:
          "text-xxs gap-1 px-1.5 py-0.5 md:gap-1.5 md:px-3 md:py-0.5 md:text-sm",
        sm: "text-xxs gap-1 px-1.5 py-0.5 md:gap-1.5 md:px-3 md:py-0.5 md:text-sm",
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

export default function BattlesPlayerLevel({
  size,
  level,
  rank,
  useRank,
  role,
  ...props
}: LevelAreaProps) {
  const { isStaff, variant, label, showImage } = useMemo(() => {
    const normalizedRole = role?.toUpperCase();
    const isStaff = normalizedRole
      ? ["ADMINISTRATOR", "OWNER", "MODERATOR", "BOT"].includes(normalizedRole)
      : false;

    const variant = isStaff
      ? (role?.toLowerCase() as LevelAreaProps["variant"])
      : (rank?.toLowerCase() as LevelAreaProps["variant"]);

    const showImage = useRank && rank && !isStaff;

    const label = !isStaff
      ? role?.toLowerCase() === "bot"
        ? "Bot"
        : `${level}`
      : role?.toLowerCase() === "administrator"
        ? "Admin"
        : role?.toLowerCase();

    return { isStaff, variant, label, showImage };
  }, [role, rank, useRank, level]);

  return (
    <div
      className={levelAreaVariants({
        size,
        variant,
      })}
      {...props}
    >
      {showImage && (
        <Image
          src={`/assets/${rank!.toLowerCase()}.webp`}
          alt={rank!}
          className="h-[10px] w-[8px] md:size-[13px]"
          width={16}
          height={16}
        />
      )}
      <div className={isStaff ? "capitalize" : undefined}>{label}</div>
    </div>
  );
}
