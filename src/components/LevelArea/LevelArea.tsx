import React from "react";

import "@/components/LevelArea/LevelArea.scss";

const LevelArea = ({ level }: ILevelAreaProps) => {
  return <div className="bg-gray-secondary border border-gray-b text-white text-sm rounded-md py-0.5 px-2">{level}</div>;
};

interface ILevelAreaProps {
  level: number;
}

export { LevelArea };
