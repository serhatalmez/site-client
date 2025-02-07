import Image from "next/image";
import React from "react";

interface ProgressBarProps {
  progress: number;
  currentRank: string;
  nextRank: string;
}

const ProgressBar: React.FC<ProgressBarProps> = ({
  progress,
  currentRank,
  nextRank,
}) => {
  return (
    <div className="flex w-full items-center justify-between">
      <div className="size-10 shrink-0 md:size-12">
        <Image
          src={`https://cdn.csgold.bet/assets/v2/ICONS/${currentRank.toLowerCase()}.webp`}
          alt={currentRank}
          width={32}
          height={32}
        />
      </div>

      <div className="relative mx-2 grow">
        <div className="relative h-2 w-full rounded-[21px] bg-gray-secondary">
          <div
            className={`absolute h-full rounded-[21px] bg-gold-main blur-lg`}
            style={{ width: `${progress}%` }}
          />
          <div
            className={`absolute h-full rounded-[21px] bg-gold-main`}
            style={{ width: `${progress}%` }}
          />
          <div
            className="absolute top-1/2 h-4 w-px -translate-y-1/2 bg-white mix-blend-plus-lighter blur-sm"
            style={{ left: `${progress}%` }}
          />
        </div>
      </div>

      <div className="size-10 shrink-0 md:size-12">
        <Image
          src={`https://cdn.csgold.bet/assets/v2/ICONS/${nextRank.toLowerCase()}.webp`}
          alt={nextRank}
          width={32}
          height={32}
        />
      </div>
    </div>
  );
};

export default ProgressBar;
