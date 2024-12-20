import "./card.css";

import Image from "next/image";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { twMerge } from "tailwind-merge";
import { useShallow } from "zustand/react/shallow";

import DisplayUser from "@/components/display-user";
import { SpriteSheetAnimation } from "@/components/sprite-sheet-animation";
import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";
import { useCoinflipContext } from "@/contexts/CoinflipContext";
import { useAppStore } from "@/features/app/store";
import { ECoinflipSide, ECoinflipState } from "@/features/coinflip/constants";
import type { ICoinflip } from "@/features/coinflip/types";
import { SOUND_KEYS } from "@/features/sound/type";
import { commafy } from "@/utils/commafy";
import { generateSha256Hash } from "@/utils/generate-sha256-hash";
const SPRITE_SHEETS = {
  GOLD_TO_WHITE: "/assets/v2/coinflip/gold_to_white_512.webp",
  WHITE_TO_GOLD: "/assets/v2/coinflip/white_to_gold_512.webp",
};
const SpriteCacheInitializer = () => {
  useEffect(() => {
    const cacheSprites = async () => {
      const cache = await caches.open("coinflip-sprites");

      // Cache both sprite sheets
      await Promise.all(
        Object.values(SPRITE_SHEETS).map(async (url) => {
          const isCached = await cache.match(url);
          if (!isCached) {
            const response = await fetch(url);
            await cache.put(url, response);
          }
        }),
      );
    };

    cacheSprites();
  }, []);

  return null;
};

const UserCard = ({
  coinflip,
  side,
  user,
}: {
  coinflip: ICoinflip;
  side: ECoinflipSide;
  user?: ICoinflip["users"][0];
}) => {
  const { me } = useAppStore(useShallow((state) => ({ me: state.me })));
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
      className={`${isUserSide ? "" : "hover:cursor-pointer"} flex size-full max-h-[206px] max-w-[159px] flex-col items-center justify-center rounded-[11px] border border-gray-b ${isUserSide ? "bg-gradient-to-b from-[#0A0A0A] to-dark-main" : "bg-dark-secondary"}`}
    >
      {isUserSide ? (
        <div className="relative flex w-full flex-col items-center justify-between px-8">
          <div className="relative flex items-center justify-center">
            <DisplayUser
              user={{ ...user, currentLevel: user.level }}
              type="vertical"
              levelSize="sm"
              avatarSize={64}
            />
            <div className="absolute bottom-7 left-1/2 size-5 -translate-x-1/2 rounded-full shadow-[0_-2px_5px_rgba(8,8,8,0.2)]">
              <Image
                src={`${user.side === ECoinflipSide.YELLOW ? "/assets/v2/coinflip/gold_320.png" : "/assets/v2/coinflip/white_320.png"}`}
                width={20}
                height={20}
                alt="Side"
                className="rounded-full"
              />
            </div>
          </div>

          {/* <div className="relative mb-2">
            <Image
              src={user?.avatar}
              width={64}
              height={64}
              alt="Avatar"
              className={`rounded-full border ${user.side === ECoinflipSide.YELLOW ? "border-gold-main" : "border-white"}`}
            />

          </div> */}

          {/* <div className="flex items-center w-full justify-evenly"> */}
          {/* <span className="text-sm font-medium text-white capitalize">
              {user.displayName.length > 7
                ? `${user.displayName.slice(0, 7)}...`
                : user.displayName}
            </span> */}
          {/* <LevelArea level={user.level.Level} size={"sm"} /> */}
          {/* </div> */}
          <div className="mt-1 flex w-full items-center justify-center rounded-[4px] border border-gray-b p-1">
            <Icons.Coin className="size-4" />
            <div className="leading-2 -mt-0.5 ml-2 flex items-center text-sm font-semibold text-gold-main">
              {commafy(coinflip.joinCost)}
            </div>
          </div>
        </div>
      ) : isCreatedByMe ? (
        <Button>Call Bot</Button>
      ) : (
        <>
          <span className="text-xs font-bold uppercase text-white">Join</span>

          <div className="mt-[10px] flex items-center rounded-[4px] border border-gray-b bg-gradient-to-b from-[#0A0A0A] to-dark-main p-1 ">
            <Icons.Coin className="size-4" />
            <div className="ml-2 text-sm font-semibold text-gold-main">
              {commafy(coinflip.joinCost)}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

const CoinflipCard = ({ coinflip }: { coinflip: ICoinflip }) => {
  const { getServerTime, playSound, me } = useAppStore(
    useShallow((state) => ({
      me: state.me,
      getServerTime: state.getServerTime,
      playSound: state.playSound,
    })),
  );
  const showSnow = useMemo(() => Math.random() > 0.5, []);
  const [spriteUrl, setSpriteUrl] = useState<string | null>(null);
  const [blurIntensity, setBlurIntensity] = useState(0);
  const [animationStartTime, setAnimationStartTime] = useState<number | null>(
    null,
  );
  const [updatePlay, setUpdatePlay] = useState(false);

  const [ended, setEnded] = useState(false);

  const creatorUser = coinflip.users.find(
    (user) => user.id === coinflip.createdBy,
  );
  const soundPlayedRef = useRef(false);

  // Track when the animation should start
  useEffect(() => {
    const isPlayings =
      coinflip.state !== ECoinflipState.PREPARING &&
      Boolean(coinflip.publicSeed) &&
      coinflip.timestampCreatedAt &&
      getServerTime() / 1000 - coinflip.timestampCreatedAt < 4;

    if (isPlayings && !animationStartTime) {
      setAnimationStartTime(getServerTime());
    } else if (!isPlayings) {
      setAnimationStartTime(null);
    }
  }, [coinflip.timestampCreatedAt]);

  // Calculate the current frame based on time elapsed since animation started
  const currentFrame = useMemo(() => {
    if (!animationStartTime) return 0;

    const elapsed = getServerTime() - animationStartTime;

    return Math.min(Math.floor(elapsed / 26), 90);
  }, [animationStartTime, getServerTime]);

  useEffect(() => {
    const shouldPlaySound =
      coinflip.state !== ECoinflipState.PREPARING &&
      Boolean(coinflip.publicSeed) &&
      coinflip.timestampCreatedAt &&
      getServerTime() / 1000 - coinflip.timestampCreatedAt < 4 &&
      coinflip.users.some((user) => user.id === me?.id);

    if (shouldPlaySound && !soundPlayedRef.current) {
      soundPlayedRef.current = true;
      playSound(SOUND_KEYS.COINFLIP);
      if (coinflip.timestampCreatedAt) {
        setTimeout(
          () => {
            setUpdatePlay(true);
          },
          coinflip.timestampCreatedAt + 2500 - getServerTime() / 1000,
        );
      }
    }
  }, [coinflip.state, coinflip.publicSeed, coinflip.timestampCreatedAt]);

  useEffect(() => {
    const loadSpriteFromCache = async () => {
      if (
        coinflip.state !== ECoinflipState.PREPARING &&
        Boolean(coinflip.publicSeed)
      ) {
        const url =
          coinflip.result === ECoinflipSide.YELLOW
            ? SPRITE_SHEETS.WHITE_TO_GOLD
            : SPRITE_SHEETS.GOLD_TO_WHITE;

        const cache = await caches.open("coinflip-sprites");
        const response = await cache.match(url);
        if (response) {
          const blob = await response.blob();
          setSpriteUrl(URL.createObjectURL(blob));
        } else {
          setSpriteUrl(url);
        }
      }
    };

    loadSpriteFromCache();
  }, [coinflip.result]);

  useEffect(() => {
    soundPlayedRef.current = false;

    setAnimationStartTime(null);
  }, [coinflip.id]);

  const otherUser = coinflip.users.find(
    (user) => user.side !== creatorUser?.side,
  );

  const isPlaying = Boolean(
    coinflip.state !== ECoinflipState.PREPARING &&
      coinflip.publicSeed &&
      coinflip.timestampCreatedAt &&
      getServerTime() / 1000 - (coinflip.timestampCreatedAt || 0) < 4,
  );

  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     const shouldUpdatePlay =
  //       coinflip.state !== ECoinflipState.PREPARING &&
  //       coinflip.publicSeed &&
  //       coinflip.timestampCreatedAt &&
  //       getServerTime() / 1000 - coinflip.timestampCreatedAt < 3.5 &&
  //       getServerTime() / 1000 - coinflip.timestampCreatedAt > 3;

  //     if (shouldUpdatePlay) {
  //       setUpdatePlay(true);
  //       clearInterval(interval);
  //     }
  //   }, 100);

  //   return () => clearInterval(interval);
  // }, [
  //   coinflip.state,
  //   coinflip.publicSeed,
  //   coinflip.timestampCreatedAt,
  //   getServerTime,
  // ]);

  const isEnded = Boolean(
    coinflip.timestampCreatedAt &&
      !isPlaying &&
      getServerTime() / 1000 - coinflip.timestampCreatedAt > 4,
  );

  if (!creatorUser) {
    return null;
  }

  return (
    <div className="relative flex h-[200px] justify-center">
      {/* <div className="absolute flex items-center justify-center bg-red-400 size-full rounded-xl"> */}
      <div className="flex size-full flex-col items-center justify-center ">
        <div
          className={twMerge(
            "size-full",
            updatePlay &&
              `${coinflip.result === ECoinflipSide.WHITE ? "coinflip-card-wrapper-white" : "coinflip-card-wrapper"}`,
            isEnded &&
              `${coinflip.result === ECoinflipSide.WHITE ? "coinflip-card-wrapper-ended coinflip-card-wrapper-ended-white" : "coinflip-card-wrapper-ended"} !animate-none`,
          )}
        >
          <div className="coinflip-card-content flex items-center justify-center text-xs">
            <div className="relative flex size-full max-h-[500px] max-w-[402px] items-center justify-between rounded-xl bg-gradient-to-b from-dark-secondary to-dark-main p-[18px] shadow-md">
              {showSnow && (
                <Image
                  src="/assets/v2/xmas/snow_top_sm.webp"
                  alt="snow"
                  width={90}
                  height={30}
                  className="pointer-events-none absolute -top-2 left-1/2 z-50 -translate-x-1/2"
                />
              )}

              <div
                className={`relative flex size-full items-center justify-between rounded-xl`}
                style={{ filter: `blur(${blurIntensity}px)` }}
              >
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

              {coinflip.eosBlockId !== null && !isPlaying && !isEnded && (
                <div className="absolute left-1/2 top-1/2 z-10 flex size-full -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-md bg-dark-secondary/60">
                  <div className="flex size-full max-h-[98px] max-w-[210px] flex-col items-center justify-center rounded-md border border-gray-secondary bg-dark-secondary text-sm text-white/40">
                    <span>Awaiting EOS block:</span>
                    <span>{coinflip.eosBlockId}</span>
                  </div>
                </div>
              )}

              {isEnded && (
                <Image
                  src={`${coinflip.result === ECoinflipSide.YELLOW ? "/assets/v2/coinflip/gold_320.png" : "/assets/v2/coinflip/white_320.png"}`}
                  alt="white"
                  className="absolute left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2"
                  width={64}
                  height={64}
                />
              )}
            </div>
          </div>
        </div>
      </div>
      {isPlaying && (
        <div className="absolute left-1/2 top-1/2 z-50 flex size-full -translate-x-1/2 -translate-y-1/2 items-center justify-center">
          <SpriteSheetAnimation
            frameDuration={26}
            height={256}
            location={spriteUrl ?? ""}
            startFrame={currentFrame}
            totalFrames={90}
            width={256}
            isLooping={false}
            rows={9}
            columns={10}
            onBlurChange={setBlurIntensity}
          />
        </div>
      )}
      {/* </div> */}
    </div>
  );
};

export { CoinflipCard, SpriteCacheInitializer };
