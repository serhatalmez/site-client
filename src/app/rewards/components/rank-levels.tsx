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
    <div className="mt-4 inline-flex items-center justify-center rounded-lg bg-gray-main">
      <div className="inline-flex items-start justify-start gap-2 p-2">
        {levels.map((level) => (
          <div
            key={level}
            onClick={() => onRankSelect(level)}
            className={`relative flex h-10 w-28 cursor-pointer flex-col items-center justify-center rounded bg-gray-secondary p-2 backdrop-blur-sm transition-all duration-200 ease-in-out hover:-translate-y-1 hover:scale-105 ${
              level === selectedRank.toLowerCase()
                ? " bg-gray-secondary "
                : "bg-gray-secondary/20"
            }`}
          >
            <Image
              src={`https://cdn.csgold.bet/assets/v2/ICONS/${level}.webp`}
              alt={level}
              width={24}
              height={24}
              className={`transition-opacity duration-200 ${
                level === selectedRank.toLowerCase() ? "" : "opacity-50"
              }`}
            />
            {level === selectedRank.toLowerCase() && (
              <>
                <div className="bg-gradient-radial absolute -top-2 left-0 h-4 w-full from-gold-main/30 to-transparent blur-lg" />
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
