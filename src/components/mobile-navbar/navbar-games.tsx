import { i18n } from "@lingui/core";
import { useRouter } from "next/navigation";

import { games } from "@/constants/games";
import NavbarGamesIcon from "@/icons/navbar_games.svg";
const NavbarGames = () => {
  const router = useRouter();
  return (
    <div className="flex w-full flex-col items-center gap-6 p-6">
      <div className="flex w-full items-center gap-2">
        <NavbarGamesIcon className="size-5 text-light-2" />
        <div className="font-semibold text-white"> Games</div>
      </div>
      <div className="flex w-full flex-col items-start justify-center gap-1">
        {Object.values(games).map((game, index) => (
          <div
            key={index}
            className="flex w-full cursor-pointer items-center gap-3 rounded bg-dark-3 p-5"
            onClick={() => {
              router.push(game.routes[0]);
            }}
          >
            <game.icon className="size-4 text-light-2" />
            <div className="text-sm font-semibold text-light-3">
              {typeof game.name === "string" ? game.name : i18n._(game.name)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export { NavbarGames };
