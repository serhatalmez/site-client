import Image from "next/image";
import React from "react";
import { twMerge } from "tailwind-merge";

import { BetAnimatedNumber } from "@/components/bet-animated-number";
import { LevelArea } from "@/components/level-area";
import { Icons } from "@/constants/icons";
import { EModalType } from "@/contexts/ModalContext";
import type { IRouletteBet } from "@/contexts/RouletteContext/types";
import { useModal } from "@/hooks/useModal";
import { commafy } from "@/utils/commafy";

const BetItem = ({ bet, finalized, won, blink, multiplier }: BetItemProps) => {
  const otherProfile = useModal(EModalType.OTHER_PROFILE);
  return (
    <div
      className={twMerge(
        "flex items-center justify-between !rounded-md",
        finalized && !won ? "lost" : "",
        blink && won ? "blink-animation" : "",
      )}
    >
      <div
        className="flex cursor-pointer items-center gap-2"
        onClick={() => otherProfile.openModal({ userId: bet.id })}
      >
        <Image
          width={32}
          height={32}
          src={bet.avatar}
          className="!h-8 !w-8 rounded-full"
          alt="User Avatar"
        />
        <LevelArea
          level={bet.currentLevel.Level}
          rank={bet.currentLevel.Tier}
          role={bet.role}
          useRank={true}
          // size={"sm"}
        />
        <div className="text-sm text-foreground">{bet.displayName}</div>
      </div>
      <div className="flex items-center gap-1">
        {!finalized ? (
          <span
            className={twMerge(
              "text-sm text-foreground transition-colors",
              finalized && won ? "text-green-500" : "",
            )}
          >
            <BetAnimatedNumber value={bet.amount} />
          </span>
        ) : (
          <span
            className={twMerge(
              "text-sm",
              won ? "text-green-500" : "text-foreground",
            )}
          >
            {won ? "+" : "-"}
            {commafy(won ? bet.amount * multiplier : 0)}
          </span>
        )}
        <Icons.Coin />
      </div>
    </div>
  );
};

interface BetItemProps {
  bet: IRouletteBet;
  finalized: boolean;
  won: boolean;
  blink: boolean;
  multiplier: number;
}

export { BetItem };
