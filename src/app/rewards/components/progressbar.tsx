import React from "react";
import Image from "next/image";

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
      <div className="h-10 w-10 flex-shrink-0 md:h-12 md:w-12">
        <Image
          src={`https://s3.us-east-1.amazonaws.com/cdn.csgold.bet/assets/img/rewards/${currentRank.toLowerCase()}.png`}
          alt={currentRank}
          width={42}
          height={42}
        />
      </div>

      <div className="relative mx-2 flex-grow">
        <div className="relative h-2 w-full rounded-[21px] bg-[#101012]">
          <div
            className={`absolute h-full rounded-[21px] bg-[#F6C358] blur-lg`}
            style={{ width: `${progress}%` }}
          />
          <div
            className={`absolute h-full rounded-[21px] bg-[#F6C358]`}
            style={{ width: `${progress}%` }}
          />
          <div
            className="absolute top-1/2 h-4 w-px -translate-y-1/2 bg-white/50 mix-blend-plus-lighter blur-sm"
            style={{ left: `${progress}%` }}
          />
        </div>
      </div>

      <div className="h-10 w-10 flex-shrink-0 md:h-12 md:w-12">
        <Image
          src={`https://s3.us-east-1.amazonaws.com/cdn.csgold.bet/assets/img/rewards/${nextRank.toLowerCase()}.png`}
          alt={nextRank}
          width={42}
          height={42}
        />
      </div>
    </div>
  );
};

export default ProgressBar;
