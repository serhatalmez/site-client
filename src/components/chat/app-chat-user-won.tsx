import Image from "next/image";

import { games } from "@/constants/games";
import { Icons } from "@/constants/icons";
import type { IMinUser } from "@/features/user/types";

const gameNameParse = {
  Roulette: ["while", "spinning the", "%GAME%"],
  Plinko: ["while", "dropping", "%GAME%", "balls"],
  CASE_BATTLES: ["during", "%GAME%"],
  Cases: ["during", "opening", "%GAME%"],
};

const GameNameToType = ({ gameName }: { gameName: string }) => {
  const gameMode = games.find((g) => g.name === gameName);
  if (!gameMode) return gameName;
  const parsed = gameNameParse[gameName as keyof typeof gameNameParse].map(
    (part) =>
      part === "%GAME%"
        ? gameName === "CASE_BATTLES"
          ? "Case Battles"
          : gameMode.name
        : part,
  );

  return (
    <>
      {parsed.map((part, i) =>
        part === gameMode.name || part === "Case Battles" ? (
          <div key={i} className="break-words text-white">
            {part}
          </div>
        ) : (
          <span key={i} className="break-words text-white/50">
            {part}
          </span>
        ),
      )}
    </>
  );
};

interface IChatUserWon {
  user: IMinUser | undefined;
  game: string;
  prize: number;
}
const ChatUserWon = ({ game, user, prize }: IChatUserWon) => {
  const gameMode = games.find((g) => g.name === game);
  return (
    <div className="my-1 flex w-full flex-col items-center rounded-md bg-gray-secondary bg-gold-stripe-rain">
      <div className="flex flex-wrap gap-x-1 break-words p-4 font-medium text-white/50">
        <span className="flex w-fit items-center gap-1 text-white">
          <Image
            src={`/assets/v2/ICONS/${user?.currentLevel.Tier.toLowerCase()}.webp`}
            alt=""
            width={14}
            height={16}
          />
          {user?.displayName}
        </span>
        <span>won</span>
        <span className="flex w-fit items-center gap-0.5 break-words text-white">
          <Icons.Coin />
          {prize}
        </span>
        <GameNameToType gameName={gameMode?.name || "Unknown Game"} />
      </div>
    </div>
  );
};

export { ChatUserWon };
