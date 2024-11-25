import "@/app/coinflip/components/Card.css";

import Image from "next/image";
import React, { useState } from "react";

import { LevelArea } from "@/components/LevelArea";
import { SpriteSheetAnimation } from "@/components/SpriteSheetAnimation";
import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";
import { useAppContext } from "@/contexts/AppContext";
import { useCoinflipContext } from "@/contexts/CoinflipContext";
import { ECoinflipSide, ECoinflipState } from "@/features/coinflip/constants";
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
  const { callBot, joinCoinflip } = useCoinflipContext();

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
        <div className="relative flex flex-col items-center justify-center">
          <div className="relative mb-2">
            <Image
              src={user?.avatar}
              width={64}
              height={64}
              alt="Avatar"
              className={`rounded-full border ${user.side === ECoinflipSide.YELLOW ? "border-gold-main" : "border-white"}`}
            />
            <div className="absolute -bottom-3 left-1/2 size-5 -translate-x-1/2 rounded-full bg-red-500 shadow-[0_-2px_5px_rgba(8,8,8,0.2)]"></div>
          </div>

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
  const creatorUser = coinflip.users.find(
    (user) => user.id === coinflip.createdBy,
  );

  if (!creatorUser) {
    return;
  }

  const otherUser = coinflip.users.find(
    (user) => user.side !== creatorUser?.side,
  );

  const isPlaying =
    coinflip.state !== ECoinflipState.PREPARING && Boolean(coinflip.publicSeed);

  return (
    <div>
      <div
        className="relative flex h-[205px] w-[330px] items-center justify-between rounded-xl bg-gradient-to-b from-dark-secondary to-dark-main p-[18px] shadow-md"
        // style={{
        //   borderImage: `radial-gradient(ellipse at top, red ${progress}%, transparent ${progress}%) 1`,
        //   borderWidth: "2px",
        //   borderStyle: "solid",
        // }}
      >
        <div
          className={`relative flex size-full items-center justify-between rounded-xl`}
          style={{ filter: `blur(${blurIntensity}px)` }}
        >
          {/* UserCards */}
          <UserCard
            coinflip={coinflip}
            side={creatorUser.side}
            user={creatorUser}
          />

          <div className="h-3/4 w-px bg-gray-light"></div>

          <UserCard
            coinflip={coinflip}
            side={
              creatorUser.side === ECoinflipSide.YELLOW
                ? ECoinflipSide.WHITE
                : ECoinflipSide.YELLOW
            }
            user={otherUser}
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
              location="/assets/v2/coinflip/gold_to_gold_256.png"
              // location="https://cdn.discordapp.com/attachments/1265632297269329970/1309207410014949396/cf_gold_gold.webp?ex=67420f6a&is=6740bdea&hm=63c94d180b414155f8308ae8ef889b5b94253c9ab966527db43c06c5e78679d4&"
              startFrame={0}
              totalFrames={90}
              width={256}
              isLooping={false}
              rows={9}
              columns={10}
              onBlurChange={setBlurIntensity}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export { CoinflipCard };
