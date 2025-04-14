import Image from "next/image";
import React from "react";

import { LevelArea } from "@/components/level-area";
import type { IUser } from "@/features/user/types";

function Avatar({ me }: { me: IUser }) {
  return (
    <div className="flex w-full items-center gap-4">
      <Image
        src={me?.avatar || "/images/avatars/default.png"}
        alt="avatar"
        width={44}
        height={44}
        className="rounded"
      />
      <div className="flex items-center gap-2">
        <div className="font-semibold text-white">{me?.displayName}</div>
        {me && (
          <LevelArea
            level={me.currentLevel.Level}
            rank={me.currentLevel.Tier}
            useRank
          />
        )}
      </div>
    </div>
  );
}

export default Avatar;
