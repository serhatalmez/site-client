import React from "react";
import "@/components/LevelBar/LevelBar.scss";
import Image from "next/image";

const LevelBarCard = ({
  progress,
  currentxp,
  maxXP,
  rank,
  currentRankname,
  nextRankname,
}: ILevelBarProps) => {
  return (
    <div className="levelbar-container">
      <div className="rank">
        <Image
        
          src={`/assets/img/levels/${currentRankname}.png`}
          alt=""
          width={24}
          height={24}
        />
        <span className="rank-text">Rank {rank}</span>
      </div>
      <div className="levelbar">
        <div className="progress-fill" style={{ width: `${progress}%` }}></div>
      </div>
      <div className="xp-info-container">
        <div className="xp-info">
          <span>
            {currentxp} XP/{maxXP} XP
          </span>
        </div>
        <div className="next-rank">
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
