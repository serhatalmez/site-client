import { LevelArea } from "@/components/level-area";
import { DetailedBattleUserInterface } from "@/features/battles/types";
import { formatName } from "@/utils/format-name";
import Image from "next/image";

interface BattleUserDisplayProps {
  user: DetailedBattleUserInterface;
}

const BattleUserDisplay = ({ user }: BattleUserDisplayProps) => {
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="rounded-full ring-1 ring-offset-8 ring-offset-dark-2 ring-green-1/25 bg-dark-5">
        {user && (
          <Image
            src={
              user?.avatar
                ? user.avatar
                : `https://cdn.csgold.bet/assets/v2/battle/bot-profile.svg`
            }
            loading="eager"
            preload
            alt="user avatar"
            className="size-12 rounded-full shadow-[0px_0px_32px_0px_rgba(88,246,123,0.5)] ring-2 ring-offset-2 ring-offset-dark-2 ring-green-1"
            width={72}
            height={72}
          />
        )}
      </div>

      {!user && (
        <div className="text-center text-sm font-semibold text-light-3">
          Awaiting player
        </div>
      )}
      {user && (
        <div className="flex items-center justify-center font-semibold text-white gap-0.5">
          {!user.isBot && (
            <LevelArea
              level={user.currentLevel.level}
              rank={user.currentLevel.tier}
              role={user.role}
              size={"sm"}
            />
          )}

          <span className="truncate w-full">
            {formatName(user.seat, user.id, user.username)}
          </span>
        </div>
      )}
    </div>
  );
};

export default BattleUserDisplay;
