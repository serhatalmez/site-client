import { LevelArea } from "@/components/level-area";
import UserAvatar from "@/components/user-avatar";
import { BOT_COLORS } from "@/features/battles/constants";
import { DetailedBattleUserInterface } from "@/features/battles/types";
import { cn } from "@/lib/utils";
import botToName from "@/utils/bot-to-name";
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
          <UserAvatar
            imageSrc={user.avatar}
            alt={
              user.isBot ? botToName(user.seat) : user.username || "User Avatar"
            }
            className={cn(
              "size-12 rounded-full bg-dark-2 text-light-1",
              user.isBot && BOT_COLORS[user.seat % BOT_COLORS.length],
            )}
            size={48}
            facehashSize={36}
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
