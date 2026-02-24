import DisplayUser from "@/components/display-user";
import UserAvatar from "@/components/user-avatar";
import { BOT_COLORS } from "@/features/battles/constants";
import { DetailedBattleUserInterface } from "@/features/battles/types";
import { cn } from "@/lib/utils";
import botToName from "@/utils/bot-to-name";
import { formatName } from "@/utils/format-name";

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
        <DisplayUser
          user={user}
          avatar={false}
          rank={!user.isBot}
          className="flex-col items-center"
        />
      )}
    </div>
  );
};

export default BattleUserDisplay;
