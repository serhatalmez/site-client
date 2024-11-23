import "@/app/coinflip/components/Card.css";

import Image from "next/image";
import React, { useState } from "react";

import { LevelArea } from "@/components/LevelArea";
import { SpriteSheetAnimation } from "@/components/SpriteSheetAnimation";
import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";
import { useAppContext } from "@/contexts/AppContext";
import { ECoinflipSide, ECoinflipState } from "@/features/coinflip/constants";
import { callBot, joinCoinflip } from "@/features/coinflip/domain";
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
      onClick={() => {
        if (isUserSide) return;

        if (isCreatedByMe) {
          callBot(coinflip.id);
        } else {
          joinCoinflip({ id: coinflip.id, side });
        }
      }}
      className={`${isUserSide ? "" : "hover:cursor-pointer"} flex h-[169px] w-[130px] flex-col items-center justify-center rounded-[11px] border border-gray-17 ${isUserSide ? "bg-gradient-to-b from-[#0A0A0A] to-dark-main" : "bg-dark-secondary"}`}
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
      ) : isCreatedByMe ? (
        <Button>Call Bot</Button>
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
  const { getServerTime } = useAppContext();
  const [blurIntensity, setBlurIntensity] = useState(0);

  const yellowUser = coinflip.users.find(
    (user) => user.side === ECoinflipSide.YELLOW,
  );

  const whiteUser = coinflip.users.find(
    (user) => user.side === ECoinflipSide.WHITE,
  );

  const isPlaying =
    coinflip.state !== ECoinflipState.PREPARING && Boolean(coinflip.publicSeed);

  return (
    <div className="relative flex h-[205px] w-[330px] items-center justify-between rounded-xl border border-gray-17 bg-gradient-to-b from-dark-secondary to-dark-main p-[18px] shadow-md">
      <div
        className={`relative flex size-full items-center justify-between rounded-xl`}
        style={{ filter: `blur(${blurIntensity}px)` }} // Apply blur dynamically
      >
        {/* UserCards */}
        <UserCard
          coinflip={coinflip}
          side={ECoinflipSide.YELLOW}
          user={yellowUser}
        />

        <div className="h-3/4 w-px bg-gray-light"></div>

        <UserCard
          coinflip={coinflip}
          side={ECoinflipSide.WHITE}
          user={whiteUser}
        />
      </div>

      {coinflip.eosBlockId !== null && !isPlaying && (
        <div className="absolute left-1/2 top-1/2 z-10 flex size-full -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-md bg-dark-secondary/60">
          <div className="flex h-[80px] w-[172px] flex-col items-center justify-center rounded-md border border-gray-b bg-dark-secondary text-sm text-white/40">
            <span>Awaiting EOS block:</span>
            <span>{coinflip.eosBlockId}</span>
          </div>
        </div>
      )}

      {isPlaying && (
        <div className="absolute left-1/2 top-1/2 z-50 flex size-full -translate-x-1/2 -translate-y-1/2 items-center justify-center">
          <SpriteSheetAnimation
            frameDuration={30.1652892562}
            height={256}
            location="https://cdn.discordapp.com/attachments/1265632297269329970/1309207410014949396/cf_gold_gold.webp?ex=67420f6a&is=6740bdea&hm=63c94d180b414155f8308ae8ef889b5b94253c9ab966527db43c06c5e78679d4&"
            startFrame={0}
            totalFrames={110}
            width={256}
            isLooping={false}
            rows={10}
            columns={11}
            onBlurChange={setBlurIntensity}
          />
        </div>
      )}
    </div>
  );
};

export { CoinflipCard };
