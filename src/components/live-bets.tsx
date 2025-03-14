import Image from "next/image";
import React, { useEffect, useState } from "react";

import { Icons } from "@/constants/icons";
import type { IMinUser } from "@/features/user/types";

interface IBetProps {
  user: IMinUser;
  amount: number;
  multiplier: number;
}

const LiveBets: React.FC<IBetProps> = ({ user, amount, multiplier }) => {
  const [randomAvatar, setRandomAvatar] = useState(
    user.avatar || "https://via.placeholder.com/48",
  );

  useEffect(() => {
    // Random avatar fetch
    fetch("https://randomuser.me/api/")
      .then((response) => response.json())
      .then((data) => {
        setRandomAvatar(
          data.results[0].picture.thumbnail || "https://via.placeholder.com/48",
        );
      })
      .catch(() => {
        // Silently handle the error
      });
  }, [user.avatar]);

  // Determine multiplier colors (for line and text)
  const getMultiplierColor = () => {
    if (multiplier === 0) {
      return {
        text: "text-yellow-400",
        border: "border-b-4 border-yellow-400",
        glow: "shadow-yellow-400/20",
      };
    }
    if (multiplier === 1) {
      return {
        text: "text-red-500",
        border: "border-b-4 border-red-500",
        glow: "shadow-red-500/20",
      };
    }
    return {
      text: "text-green-400",
      border: "border-b-4 border-green-400",
      glow: "shadow-green-400/20",
    };
  };

  const colors = getMultiplierColor();

  return (
    <div
      className={`flex w-32 flex-col items-center rounded-lg bg-[#1A202C] p-4 text-white shadow-2xl ${colors.glow} ${colors.border}`}
    >
      {/* Profile Picture */}
      <div className="mb-6 size-14 overflow-hidden rounded-full shadow-xl">
        <Image
          src={randomAvatar} // Random avatar
          alt={`${user.displayName}'s profile`}
          width={48}
          height={48}
          className="size-full object-cover"
        />
      </div>

      {/* Multiplier */}
      <p className={`mb-1 text-lg font-bold ${colors.text} drop-shadow-lg`}>
        {multiplier.toFixed(2)}x
      </p>

      {/* Amount */}
      <div className="flex items-center space-x-1 rounded bg-gray-900/50 px-2 py-1 shadow-md">
        <span className="text-yellow-400">
          <Icons.Coin />
        </span>
        <p className="text-sm text-white">{amount.toLocaleString()}</p>
      </div>
    </div>
  );
};

export default LiveBets;
