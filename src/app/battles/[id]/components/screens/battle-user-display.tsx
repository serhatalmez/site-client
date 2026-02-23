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

      {!user && (
        <div className="text-center text-sm font-semibold text-light-3">
          Awaiting player
        </div>
      )}
      {user && (
        <div className="inline-flex items-center justify-center gap-2 font-semibold text-white">
          <span className="mb-0.5 w-full max-w-20 truncate">
            {formatName(user.seat, user.id, user.username)}
          </span>

          {!user.isBot && (
            <LevelArea
              level={user.currentLevel.level}
              rank={user.currentLevel.tier}
              role={user.role}
              size={"sm"}
            />
          )}
        </div>
      )}
    </div>
  );
};

export default BattleUserDisplay;
