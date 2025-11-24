import Image from "next/image";

import type {
  BattleWinnersInterface,
  DetailedBattleUserInterface,
} from "@/features/battles/types";
import { cn } from "@/lib/utils";
import { formatName } from "@/utils/format-name";

export default function Winners({
  users,
  winners,
}: {
  users: DetailedBattleUserInterface[];
  winners: BattleWinnersInterface;
}) {
  const winnerUsers = users.filter((user) =>
    winners.winningTeamUsers.includes(user.id),
  );

  return (
    <div
      className={cn(
        "z-[100] flex items-center gap-2 text-sm font-semibold text-white",
        winnerUsers.length > 2 && "max-md:flex-col max-md:gap-0",
      )}
    >
      {winnerUsers.map((user, index) => (
        <div
          key={index + user.id + "winners"}
          className="z-[100] flex items-center gap-2 text-lg"
        >
          <Image
            src={
              user.avatar ||
              `https://cdn.csgold.bet/assets/v2/battle/bot-profile.svg`
            }
            alt="user avatar"
            width={18}
            height={18}
            className="size-5 rounded"
          />
          {formatName(user.seat, user.id, user.username)}
          {index !== winnerUsers.length - 1 && (
            <span className="font-medium">&</span>
          )}
        </div>
      ))}
    </div>
  );
}
