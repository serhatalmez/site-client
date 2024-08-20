import React from "react";

import "@/components/LevelArea/LevelArea.scss";

const LevelArea = ({ level }: ILevelAreaProps) => {
  return <div className="level-area">{level}</div>;
};

interface ILevelAreaProps {
  level: number;
}

export { LevelArea };
