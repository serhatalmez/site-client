import "./card.css";

import { motion } from "framer-motion";
import { PlusIcon } from "lucide-react";
import Image from "next/image";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { twMerge } from "tailwind-merge";
import { useShallow } from "zustand/react/shallow";

import DisplayBalance from "@/components/display-balance";
import DisplayUser from "@/components/display-user";
import { SpriteSheetAnimation } from "@/components/sprite-sheet-animation";
import { Button } from "@/components/ui/button";
import { useCoinflipContext } from "@/contexts/CoinflipContext";
import { EModalType } from "@/contexts/ModalContext";
import { useAppStore } from "@/features/app/store";
import { ECoinflipSide, ECoinflipState } from "@/features/coinflip/constants";
import type { ICoinflip } from "@/features/coinflip/types";
import { SOUND_KEYS } from "@/features/sound/type";
import { useModal } from "@/hooks/useModal";
import { generateSha256Hash } from "@/utils/generate-sha256-hash";
const SPRITE_SHEETS = {
  GOLD_TO_WHITE:
    "https://cdn.csgold.bet/assets/v2/coinflip/gold_to_white_512.webp",
  WHITE_TO_GOLD:
    "https://cdn.csgold.bet/assets/v2/coinflip/white_to_gold_512.webp",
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
  right,
  updatePlay,
  isEnded,
}: {
  coinflip: ICoinflip;
  side: ECoinflipSide;
  user?: ICoinflip["users"][0];
  right?: boolean;
  updatePlay?: boolean;
  isEnded?: boolean;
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
      className={`${isUserSide ? "" : "hover:cursor-pointer"} flex size-full max-h-[206px] max-w-[96px] flex-col items-center justify-center rounded-[11px]`}
    >
      {isUserSide ? (
        <div className="relative flex h-[120px] w-full flex-col items-center justify-between">
          <div className="relative flex max-w-[96px] items-center justify-center text-base font-semibold">
            {coinflip.result === side && (updatePlay || isEnded) && (
              <motion.div
                initial={{ scale: 0.8, translateY: 10 }}
                animate={{ scale: 1, translateY: 0 }}
                transition={{ duration: 0.5 }}
                className="absolute -top-6 z-50 flex items-center justify-center"
              >
                <Image
                  src="https://cdn.csgold.bet/assets/v2/coinflip/crown.svg"
                  width={48}
                  height={48}
                  alt="crown"
                />
              </motion.div>
            )}
            <DisplayUser
              user={{ ...user, currentLevel: user.level }}
              type="vertical"
              levelSize="sm"
              avatarSize={72}
              truncateAt={96}
            />
            <div
              className={twMerge(
                "absolute left-0 top-[28px] size-5 rounded-full shadow-[0_-2px_5px_rgba(8,8,8,0.2)]",
                right && "left-auto -right-2",
              )}
            >
              <Image
                src={`${user.side === ECoinflipSide.YELLOW ? "https://cdn.csgold.bet/assets/v2/coinflip/gold_320.png" : "https://cdn.csgold.bet/assets/v2/coinflip/white_320.png"}`}
                width={20}
                height={20}
                alt="Side"
                className="rounded-full"
              />
            </div>
          </div>
        </div>
      ) : isCreatedByMe ? (
        // <Button>Call Bot</Button>
        <div className="flex h-[120px] flex-col">
          <div className="flex size-[72px] items-center justify-center rounded-md border border-foreground">
            <PlusIcon size={32} className="text-foreground" />
          </div>
          <span className="mt-3 w-full text-center text-base font-medium text-foreground">
            Call Bot
          </span>
        </div>
      ) : (
        // <>
        //   <span className="text-xs font-bold text-white uppercase">Join</span>

        //   {/* <div className="mt-[10px] flex items-center rounded-[4px] border border-gray-b p-1 ">
        //     <Icons.Coin className="size-4" />
        //     <div className="ml-2 text-sm font-semibold text-gold-main">
        //       {commafy(coinflip.joinCost)}
        //     </div>
        //   </div> */}
        // </>
        <div className="flex h-[120px] flex-col">
          <div className="flex size-[72px] items-center justify-center rounded-md border border-foreground">
            <PlusIcon size={32} className="text-foreground" />
          </div>
          <span className="mt-3 w-full text-center text-base font-medium text-foreground">
            Join
          </span>
        </div>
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
  const { openModal } = useModal(EModalType.PROVABLY_FAIR);
  const showSnow = useMemo(() => Math.random() > 0.5, []);
  const [spriteUrl, setSpriteUrl] = useState<string | null>(null);
  const [blurIntensity, setBlurIntensity] = useState(0);
  const [animationStartTime, setAnimationStartTime] = useState<number | null>(
    null,
  );
  const [updatePlay, setUpdatePlay] = useState(false);

  const [countdown, setCountdown] = useState<number | null>(null);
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
      getServerTime() / 1000 - (coinflip.timestampCreatedAt + 3) < 4;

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
    setTimeout(() => {
      const shouldPlaySound =
        coinflip.state !== ECoinflipState.PREPARING &&
        Boolean(coinflip.publicSeed) &&
        coinflip.timestampCreatedAt &&
        getServerTime() / 1000 - (coinflip.timestampCreatedAt + 3) < 4 &&
        coinflip.users.some((user) => user.id === me?.id);

      if (shouldPlaySound && !soundPlayedRef.current) {
        soundPlayedRef.current = true;
        playSound(SOUND_KEYS.COINFLIP);
        if (coinflip.timestampCreatedAt) {
          setTimeout(
            () => {
              setUpdatePlay(true);
            },
            coinflip.timestampCreatedAt + 26 * 90 - getServerTime() / 1000,
          );
        }
      }
    }, 3000);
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
    setTimeout(() => {
      loadSpriteFromCache();
    }, 3000);
    if (!isEnded) {
      setCountdown(3);
    }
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
      getServerTime() / 1000 - (coinflip.timestampCreatedAt + 3 || 0) < 4,
  );

  const isEnded = Boolean(
    coinflip.timestampCreatedAt &&
      !isPlaying &&
      getServerTime() / 1000 - (coinflip.timestampCreatedAt - 3) > 4,
  );

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying && countdown !== null) {
      timer = setInterval(() => {
        setCountdown((prevCount) => {
          if (prevCount === 0) {
            clearInterval(timer);
            return null; // Countdown finished
          }
          return prevCount !== null ? prevCount - 1 : null;
        });
      }, 1000);
    }

    return () => clearInterval(timer); // Clean up on unmount or when dependency changes
  }, [coinflip.timestampCreatedAt, countdown]);

  if (!creatorUser) {
    return null;
  }

  return (
    <div
      className={twMerge(
        "relative flex h-[158px] justify-center ",
        updatePlay && "animate-coinflip-hit",
      )}
    >
      {/* <div className="absolute flex items-center justify-center bg-red-400 size-full rounded-xl"> */}
      <div className="flex size-full max-w-[356px] flex-col items-center justify-center ">
        <div
          className={twMerge(
            "size-full",
            updatePlay &&
              `${coinflip.result === ECoinflipSide.WHITE ? "coinflip-card-wrapper-white" : "coinflip-card-wrapper"} `,
            isEnded &&
              `${coinflip.result === ECoinflipSide.WHITE ? "coinflip-card-wrapper-ended coinflip-card-wrapper-ended-white" : "coinflip-card-wrapper-ended"} !animate-none`,
          )}
        >
          <div className="coinflip-card-content flex items-center justify-center text-xs ">
            <div className="relative flex size-full max-h-[300px] max-w-[356px] items-center justify-between rounded-xl bg-dark-secondary p-[18px] ">
              {showSnow && (
                <Image
                  src="https://cdn.csgold.bet/assets/v2/xmas/snow_top_sm.webp"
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
                  updatePlay={updatePlay}
                  isEnded={isEnded}
                />

                <Image
                  src="https://cdn.csgold.bet/assets/v2/coinflip/vs.webp"
                  width={56}
                  height={16}
                  alt="vs"
                  className="absolute left-1/2 z-50 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center"
                />

                <div className="absolute -bottom-6 left-1/2 z-50 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center text-base">
                  <DisplayBalance balance={coinflip.joinCost} />
                  <div className="absolute -bottom-4 left-1/2 z-50 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center text-base">
                    {/* <DisplayBalance balance={coinflip.joinCost} />{" "} */}
                    <Button
                      size="icon"
                      variant="ghost"
                      className=" absolute -bottom-7 left-1/2 z-50 -translate-x-1/2 text-[10px] font-light tracking-widest"
                      onClick={() =>
                        openModal({
                          id: coinflip.id,
                          game: "Coinflip",
                          serverSeed: coinflip.serverSeed,
                          publicSeed: coinflip.publicSeed,
                          eosBlockId: coinflip.eosBlockId,
                          timestampCreatedAt: coinflip.timestampCreatedAt,
                          showPbSeed: true,
                          showCreationTime: true,
                        })
                      }
                    >
                      {" "}
                      Provably fair
                    </Button>
                  </div>
                </div>

                <UserCard
                  coinflip={coinflip}
                  side={
                    creatorUser.side === ECoinflipSide.YELLOW
                      ? ECoinflipSide.WHITE
                      : ECoinflipSide.YELLOW
                  }
                  user={otherUser}
                  updatePlay={updatePlay}
                  isEnded={isEnded}
                  right
                />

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
                    src={`${coinflip.result === ECoinflipSide.YELLOW ? "https://cdn.csgold.bet/assets/v2/coinflip/gold_320.png" : "https://cdn.csgold.bet/assets/v2/coinflip/white_320.png"}`}
                    alt="white"
                    className="absolute left-1/2 top-[60px] z-50 -translate-x-1/2 -translate-y-1/2"
                    width={64}
                    height={64}
                  />
                )}
              </div>
            </div>
          </div>
        </div>
        {isPlaying && (
          <div className="absolute left-1/2 top-[60px] z-50 flex size-full -translate-x-1/2 -translate-y-1/2 items-center justify-center">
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

        {countdown && coinflip.timestampCreatedAt && (
          <motion.div
            className="absolute z-50 flex h-2/3 w-16 items-center justify-center text-7xl font-bold text-white"
            initial={{ scale: 0.7, opacity: 0, y: 20 }}
            animate={{ scale: 1.2, opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            key={countdown}
          >
            {countdown}
          </motion.div>
        )}
        {/* </div> */}
      </div>
      {isPlaying && (
        <div className="absolute left-1/2 top-[60px] z-50 flex size-full -translate-x-1/2 -translate-y-1/2 items-center justify-center">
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
    </div>
  );
};

export { CoinflipCard, SpriteCacheInitializer };
