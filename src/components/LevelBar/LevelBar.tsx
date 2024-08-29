import React from "react";
import "@/components/LevelBar/LevelBar.scss";

const LevelBar = ({ progress, currentxp, rank }: ILevelBarProps) => {
  return (
    <div className="levelbar-container">
      <div className="rank">Rank {rank}</div>
      <div className="levelbar">
        <div className="progress-fill" style={{ width: `${progress}%` }}></div>
      </div>
      <div className="xp-info">{currentxp} XP/2000 XP</div>
    </div>
  );
};

interface ILevelBarProps {
  progress: number;
  currentxp: number;
  rank: number;
}

export { LevelBar };
