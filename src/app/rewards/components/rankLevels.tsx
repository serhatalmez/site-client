import Image from "next/image";
import React from "react";

interface RankLevelsProps {
  selectedRank: string;
  onRankSelect: (level: string) => void;
  levels: string[];
}

const RankLevels: React.FC<RankLevelsProps> = ({
  selectedRank,
  onRankSelect,
  levels,
}) => {
  return (
    <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
      <div className="flex w-full max-w-[730px] flex-wrap items-center justify-center gap-3.5">
        {levels.map((level) => (
          <div
            key={level}
            onClick={() => onRankSelect(level)}
            className={`relative flex h-[69px] w-[110px] cursor-pointer flex-col items-center justify-center gap-3 rounded-md border bg-gray-secondary/30 p-2.5 shadow-md backdrop-blur-sm transition-colors duration-200 ease-in-out ${
              level === selectedRank.toLowerCase()
                ? "border-yellow-400 before:absolute before:inset-0 before:bg-gradient-to-b before:from-yellow-400/20 before:to-transparent"
                : "border-gray-main hover:border-yellow-400"
            } `}
          >
            <Image
              src={`https://s3.us-east-1.amazonaws.com/cdn.csgold.bet/assets/img/rewards/${level}.png`}
              alt={level}
              width={52}
              height={46}
              className={`transition-opacity duration-200 ${
                level === selectedRank.toLowerCase() ? "" : "opacity-50"
              }`}
            />
            {level === selectedRank.toLowerCase() && (
              <>
                <div className="bg-gradient-radial absolute -top-2 left-0 h-4 w-full from-yellow-400/30 to-transparent blur-lg" />
                <div className="bg-gradient-radial absolute -bottom-2 left-8 h-4 w-11 from-white/30 to-transparent blur-lg" />
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default RankLevels;
