import "@/components/LevelBar/LevelBar.scss";

import Image from "next/image";
import React from "react";

const LevelBarCard = ({
  progress,
  currentxp,
  maxXP,
  rank,
  currentRankname,
  nextRankname,
}: ILevelBarProps) => {
  return (
    <div className="relative h-auto w-full rounded-md border border-gray-b bg-dark-secondary px-4 py-3">
      <div className="mb-2 flex items-center gap-2 font-medium">
        <Image
          src={`/assets/img/levels/${currentRankname}.png`}
          alt=""
          width={24}
          height={24}
        />
        <span>Rank {rank}</span>
      </div>
      <div className="h-2 w-full rounded-md bg-white/20">
        <div
          className="h-full rounded-md bg-gold-main transition-all"
          style={{ width: `${progress}%` }}
        />
      </div>
      <div className="mt-1.5 flex items-center gap-2">
        <div className="text-xs text-white/50">
          <span>
            {currentxp} xp/{maxXP} xp
          </span>
        </div>
        <div className="flex items-center gap-1 text-sm text-white/50">
          <Image
            src={`/assets/img/levels/${nextRankname}.png`}
            alt=""
            width={24}
            height={24}
          />
          <span>Next</span>
        </div>
      </div>
    </div>
  );
};

interface ILevelBarProps {
  progress: number;
  currentxp: number;
  maxXP: number;
  rank: number;
  currentRankname: string;
  nextRankname: string;
}

export { LevelBarCard };
