import Image from "next/image";

import type {
  BattleWinnersInterface,
  DetailedBattleUserInterface,
} from "@/features/battles/types";
import { cn } from "@/lib/utils";
import { formatName } from "@/utils/format-name";
import BattleUserDisplay from "./battle-user-display";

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
        <BattleUserDisplay key={user.id} user={user} />
      ))}
    </div>
  );
}
