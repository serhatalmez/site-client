import Image from "next/image";
import React from "react";

import { LevelArea } from "@/components/LevelArea";
import { Icons } from "@/constants/icons";
import { useAppContext } from "@/contexts/AppContext";
import { ECoinflipSide } from "@/features/coinflip/constants";
import type { ICoinflip } from "@/features/coinflip/types";
import { commafy } from "@/utils/commafy";
import { generateSha256Hash } from "@/utils/generateSha256Hash";

const UserCard = ({
  coinflip,
  side,
  user,
}: {
  coinflip: ICoinflip;
  side: ECoinflipSide;
  user?: ICoinflip["users"][0];
}) => {
  const { me } = useAppContext();

  const isCreatedByMe =
    coinflip.createdBy === me?.id ||
    coinflip.createdBy === generateSha256Hash(me?.id ?? "");

  const isUserSide = side === user?.side;

  return (
    <div
      className={`flex h-[169px] w-[130px] flex-col items-center justify-center rounded-lg border border-gray-17 ${isUserSide ? "bg-gradient-to-b from-[#0A0A0A] to-dark-main" : "bg-dark-secondary"}`}
    >
      {isUserSide ? (
        <div className="flex flex-col items-center justify-center">
          <Image
            src={user?.avatar}
            width={32}
            height={32}
            alt="Avatar"
            className="size-16 rounded-full"
          />
          <div className="mt-2 flex w-full items-center justify-evenly">
            <span className="text-sm font-medium capitalize text-white">
              {user.displayName}
            </span>
            <LevelArea level={user.level.Level} size={"sm"} />
          </div>
          <div className="mt-[10px] flex items-center rounded-[4px] border border-gray-17 bg-gradient-to-b from-[#0A0A0A] to-dark-main p-1">
            <Icons.Coin className="size-4" />
            <div className="ml-2 text-sm font-semibold text-primary">
              {commafy(coinflip.joinCost)}
            </div>
          </div>
        </div>
      ) : (
        <>
          <span className="text-xs font-bold uppercase text-white">Join</span>

          <div className="mt-[10px] flex items-center rounded-[4px] border border-gray-17 bg-gradient-to-b from-[#0A0A0A] to-dark-main p-1">
            <Icons.Coin className="size-4" />
            <div className="ml-2 text-sm font-semibold text-primary">
              {commafy(coinflip.joinCost)}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

const CoinflipCard = ({ coinflip }: { coinflip: ICoinflip }) => {
  const yellowUser = coinflip.users.find(
    (user) => user.side === ECoinflipSide.YELLOW,
  );

  const whiteUser = coinflip.users.find(
    (user) => user.side === ECoinflipSide.WHITE,
  );

  return (
    <div className="flex h-[205px] w-[330px] items-center justify-between rounded-xl border border-gray-17 bg-gradient-to-b from-dark-secondary to-dark-main p-[18px] shadow-md">
      <UserCard
        coinflip={coinflip}
        side={ECoinflipSide.YELLOW}
        user={yellowUser}
      />

      {/* Divider */}
      <div className="h-3/4 w-px bg-gray-light"></div>

      <UserCard
        coinflip={coinflip}
        side={ECoinflipSide.WHITE}
        user={whiteUser}
      />
    </div>
  );
};

export { CoinflipCard };
