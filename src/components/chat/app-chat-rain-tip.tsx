import Image from "next/image";

import type { IMinUser } from "@/features/user/types";
import Announcement from "@/icons/announcement.svg";
import Coin from "@/icons/coin.svg";
import { commafy } from "@/utils/commafy";
import { settings } from "@/utils/settings";

import { LevelArea } from "../level-area";

interface IChatRainTipProps {
  user: IMinUser;
  prize: number;
}

const ChatRainTipMessage = ({ user, prize }: IChatRainTipProps) => {
  return (
    <div className="my-1 flex w-full flex-col items-center rounded-md py-2">
      <div className="flex h-10 w-full justify-between border border-secondary-b bg-secondary-500 px-4 py-2 shadow-neutral">
        <div className="flex">
          <Image
            src={
              settings.eventMode !== "xmas"
                ? "https://cdn.csgold.bet/assets/v2/logo.svg"
                : "https://cdn.csgold.bet/assets/v2/xmas/xmas-logo-v2.svg"
            }
            alt="CSGOLD.bet"
            width={78}
            height={22}
            className="size-full"
            priority
          />
        </div>
        <div className="flex items-center gap-1.5">
          <Announcement className="text-sm text-yellow-2" />
          <span className="text-sm text-secondary-300">Announcement</span>
        </div>
      </div>
      <div className="flex flex-wrap gap-x-1 break-words border border-secondary-b bg-gray-main p-4 text-sm text-white shadow-neutral">
        <span>{user.displayName}</span>
        <LevelArea
          level={user.currentLevel.Level}
          rank={user.currentLevel.Tier}
          role={user.role}
          size={"sm"}
          useRank
        />
        <span>tipped</span>
        <span className="flex w-fit items-center gap-0.5 font-medium text-yellow-2">
          <Coin />
          {commafy(prize)}
        </span>
        <span>to the</span>
        <span>rain pool</span>
      </div>
    </div>
  );
};

export { ChatRainTipMessage };
