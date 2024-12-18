import Image from "next/image";

import { Icons } from "@/constants/icons";
import type { IMinUser } from "@/features/user/types";
import { commafy } from "@/utils/commafy";

import { LevelArea } from "../level-area";

interface IChatRainTipProps {
  user: IMinUser;
  prize: number;
}

const ChatRainTipMessage = ({ user, prize }: IChatRainTipProps) => {
  return (
    <div className="my-1 flex w-full flex-col items-center gap-2 rounded-md border border-gold-main bg-dark-0a bg-gold-stripe-rain p-4">
      <div className="flex w-full flex-col gap-1 text-sm font-medium text-white">
        <div className="flex items-center gap-1.5">
          <Icons.Announcement className="text-lg text-gold-main" />
          <span className="font-semibold text-secondary-300">ANNOUNCEMENT</span>
        </div>
        <div className="flex items-center gap-2">
          <Image
            src={user.avatar}
            width={24}
            height={24}
            className="rounded-full"
            alt="User Avatar"
          />
          <span>{user.displayName}</span>
          <LevelArea
            level={user.currentLevel.Level}
            rank={user.currentLevel.Tier}
            role={user.role}
            size={"sm"}
            useRank
          />
        </div>
        <span>
          Tipped <span className="text-gold-main">{commafy(prize)}</span> to the
          Rain Pool
        </span>
      </div>
    </div>
  );
};

export { ChatRainTipMessage };
