import "@/components/LevelArea/LevelArea.scss";

import React from "react";

const LevelArea = ({ level }: ILevelAreaProps) => {
  return (
    <div className="rounded-md border border-gray-b bg-gray-secondary px-2 py-0.5 text-sm text-white">
      {level}
    </div>
  );
};

interface ILevelAreaProps {
  level: number;
}

export { LevelArea };
