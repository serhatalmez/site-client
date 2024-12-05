/* eslint-disable @typescript-eslint/no-explicit-any */

import { motion, useAnimate, useMotionValue } from "framer-motion";
import Image from "next/image";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import seedrandom from "seedrandom";
import { twMerge } from "tailwind-merge";

import Avatar from "@/app/battles/components/avatar";
import ChipsIcon from "@/assets/icons/coin.svg";
import AnimatedNumber from "@/components/animated-number";
import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";
import { useBattleContext } from "@/contexts/BattleContext";
import type { IBattleUser, ICase, ICaseSkin } from "@/features/battles/types";
import { SOUND_KEYS } from "@/features/sound/type";
import { commafy } from "@/utils/commafy";
import { getPriceColor } from "@/utils/price-to-color";

type ISpinnerProps = {
  items?: ICaseSkin[];
  winning_item?: ICaseSkin;
  user?: IBattleUser;
  total_won?: string;
  state: string;
  isSelf?: boolean;
  seat: number;
  battleId?: string;
  currentCrate: ICase;
  currentRound: number;
  useRoundElapsedTime: TRoundElapsedTime;
  joinPrice?: number;
  useIsEnded?: boolean;
  roundDuration?: number;
  goldenSpin?: boolean;
  drops?: ICaseSkin[];
  type?: string;
  amountWon?: (id: string) => number | undefined;
  propStyling?: string;
  slots?: number;
  versus?: string;
  isSolo?: boolean;
  playSound: (sound: keyof typeof SOUND_KEYS) => void;
};

type TRoundElapsedTime = {
  timeUntilNextRound: number;
  currentRoundDuration: number;
  currentRoundElapsedTime: number;
};

const activateItems = 15;
const gap = 24;
const totalTickets = 100000;
const numberOfItems = 40;
const winningTile = 35;

const Spinner: React.FC<ISpinnerProps> = ({
  winning_item,
  user,
  isSelf,
  state,
  seat,
  battleId,
  currentCrate,
  currentRound,
  useRoundElapsedTime,
  joinPrice,
  goldenSpin,
  useIsEnded,
  drops,
  type,
  amountWon,
  propStyling,
  playSound,
  slots,
  versus,
  isSolo,
}) => {
  const [scope, animate] = useAnimate();
  const [currentTile, setCurrentTile] = useState<number>(0);
  const [winningItem, setWinningItem] = useState<ICaseSkin | null>(null);
  const [generatedItems, setGeneratedItems] = useState<ICaseSkin[]>([]);
  const [transitionGold, setTransitionGold] = useState<boolean>(false);
  const [joinLoading, setJoinLoading] = useState<boolean>(false);
  const [isGoldenSpinButNotZero, setIsGoldenSpinButNotZero] =
    useState<boolean>(false);
  const x = useMotionValue(0);

  // const dropSound = new Audio("/assets/sounds/drop.wav");
  // const tickSound = new Audio(
  //   "https://s3.us-east-1.amazonaws.com/cdn.csgold.bet/assets/sound/battles/battles-click-sound.wav",
  // );
  // const chipsSound = new Audio(
  //   "https://s3.us-east-1.amazonaws.com/cdn.csgold.bet/assets/sound/battles/gold-bag.wav",
  // );

  // tickSound.volume = 0.08;
  // chipsSound.volume = 0.1;

  let joinBattle: (arg0: string, arg1: number) => Promise<any>;
  let callBots: (arg0: string, arg1: number) => Promise<any>;

  // WHY ?
  if (type !== "normal") {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    ({ joinBattle, callBots } = useBattleContext());
  }

  // Join or call bots
  const onJoinOrCallBots = () => {
    setJoinLoading(true);

    if (type === "normal") {
      return; // Disable the functionality for "normal" type
    }

    if (isSelf) {
      callBots(battleId ?? "", seat).finally(() => {
        setTimeout(() => {
          setJoinLoading(false);
        }, 800);
      });
    } else {
      joinBattle(battleId ?? "", seat).finally(() => {
        setTimeout(() => {
          setJoinLoading(false);
        }, 800);
      });
    }
  };

  // WHY ?
  if (!user?.displayName) user = undefined;

  // WHAT IS THIS ?
  const isPreparing = state === "PREPARING";

  // Generate items for the round
  const useGenerateItems = useMemo(() => {
    if (
      currentRound === -1 ||
      !currentCrate ||
      !user ||
      !winning_item ||
      (currentRound > 0 &&
        useRoundElapsedTime.timeUntilNextRound <=
          useRoundElapsedTime.currentRoundDuration - 1000)
    )
      return;

    // Create a deterministic seed string
    const seed = `${battleId}-${currentCrate.id}-${currentRound}-${seat}`;
    // const rng = seedrandom(seed);

    const items = Array.from({ length: numberOfItems }, (_, i) => {
      // Generate a deterministic random number for each position
      // Using the index in the seed ensures different but consistent values

      const positionSeed = `${seed}-position-${i}-${isSolo && Math.random()}`;
      const positionRng = seedrandom(positionSeed);
      const randomNumber = positionRng();

      let cumulativeWeight = 0;

      // Handle winning tile separately to ensure consistency
      if (i === winningTile) {
        if (goldenSpin) {
          return winning_item.price >= currentCrate.price * 3
            ? goldDummyItem
            : winning_item;
        }
        return winning_item;
      }

      // Regular item selection with weighted probability
      for (const item of currentCrate.skins) {
        cumulativeWeight += (item.ticketEnd - item.ticketStart) / totalTickets;

        if (randomNumber <= cumulativeWeight) {
          if (goldenSpin) {
            return item.price >= currentCrate.price * 3 ? goldDummyItem : item;
          }
          return item;
        }
      }

      // Fallback return (shouldn't normally reach here)
      return currentCrate.skins[0];
    });

    return items;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    battleId,
    currentCrate?.id,
    currentRound,
    seat,
    winning_item,
    winningTile,
  ]);

  // Generate only items below 10000 ticket range for golden spin
  // Current implementation has potential bias issues:
  const useGenerateGoldenItems = useMemo(() => {
    if (!currentCrate || !user || !winning_item) return;

    const seed = `${battleId}-${currentCrate.id}-${currentRound}-${seat}`;
    const goldenItems = currentCrate.skins.filter(
      (item) => item.price >= currentCrate.price * 3,
    );

    // Current weight calculation may be skewed

    // Improved implementation with proper weight distribution:
    const items = Array.from({ length: numberOfItems }, (_, i) => {
      const positionSeed = `${seed}-position-${i}-${isSolo && Math.random()}`;
      const positionRng = seedrandom(positionSeed);
      const randomNumber = positionRng();

      // Handle winning tile case
      if (i === winningTile) {
        return winning_item;
      }

      // Calculate total weight for normalization
      const totalWeight = goldenItems.reduce(
        (sum, item) => sum + (item.ticketEnd - item.ticketStart),
        0,
      );

      let cumulativeWeight = 0;

      // Normalize weights to ensure fair distribution
      for (const item of goldenItems) {
        const itemWeight = (item.ticketEnd - item.ticketStart) / totalWeight;
        cumulativeWeight += itemWeight;

        if (randomNumber <= cumulativeWeight) {
          return item;
        }
      }

      // Improved fallback: select random item instead of first one
      const fallbackIndex = Math.floor(randomNumber * goldenItems.length);
      return goldenItems[fallbackIndex];
    });

    return items;
  }, [battleId, currentCrate, currentRound, seat, user, winning_item]);

  // RUN SPIN ANIMATION
  useEffect(() => {
    if (
      seat === undefined ||
      seat === null ||
      !winning_item ||
      !user ||
      currentRound === -1 ||
      (currentRound > 0 &&
        useRoundElapsedTime.timeUntilNextRound <=
          useRoundElapsedTime.currentRoundDuration - 1000)
    )
      return;

    // Make sure positon and winningItem is reset before animation begins
    setWinningItem(null);
    x.set(-968);

    const runSpinnerAnimation = async () => {
      if (!animate) return;
      const rng = seedrandom(
        `${battleId}-${currentCrate.id}-${currentRound}-${seat}`,
      );

      const totalDistance =
        (172 + gap) * winningTile +
        86 +
        Math.floor(rng() * (172 + gap / 2)) -
        (86 + gap);
      await animate(scope.current, { opacity: 0 }, { duration: 0.1 });
      await animate(
        scope.current,
        { x: -768, opacity: 1, at: 0 },
        { duration: 0.3 },
      );

      await animate(
        scope.current,
        { x: -totalDistance },
        {
          duration: 7,
          ease: [0.28, 0.75, 0.38, 0.99],
        },
      );

      await animate(
        scope.current,
        { x: -((172 + gap) * winningTile + 86) },
        { duration: 0.2, ease: "easeIn" },
      );

      // Display winning item data on screen
      if (!(winning_item.price >= currentCrate.price * 3) || !goldenSpin) {
        setWinningItem(winning_item);
        playSound(SOUND_KEYS.GOLD_BAG);
      }

      // if (seat === 0 || seat === undefined) {
      //   chipsSound.currentTime = 0;
      //   // chipsSound.play();
      // }

      // GOLDEN SPIN LOGIC HERE
      if (goldenSpin && winning_item.price >= currentCrate.price * 3) {
        // Initiate golden spin transition
        setTransitionGold(true);
        if (seat !== 0) {
          setIsGoldenSpinButNotZero(true);
        }
        playSound(SOUND_KEYS.GOLD_SPIN);
        setTimeout(() => {
          setTransitionGold(false);
        }, 3422);
        setTimeout(() => {
          setIsGoldenSpinButNotZero(false);
        }, 7000);

        // Play golden spin roller
        setTimeout(async () => {
          await animate(scope.current, { opacity: 0 }, { duration: 0.1 });
          x.set(-968);
          setGeneratedItems(useGenerateGoldenItems as ICaseSkin[]);
          await animate(
            scope.current,
            { x: -768, opacity: 1 },
            { duration: 0.3 },
          );

          await animate(
            scope.current,
            { x: -totalDistance },
            {
              duration: 7,
              ease: [0.28, 0.75, 0.38, 0.99],
            },
          );

          await animate(
            scope.current,
            { x: -((172 + gap) * winningTile + 86) },
            { duration: 0.2, ease: "easeIn" },
          );

          setWinningItem(winning_item);
          playSound(SOUND_KEYS.GOLD_BAG);
        }, 3480);
      }
    };

    runSpinnerAnimation();
  }, [currentRound]);
  const [lastSoundTime, setLastSoundTime] = useState<number>(0);

  const throttledPlaySound = useCallback(
    (soundKey: keyof typeof SOUND_KEYS) => {
      const now = Date.now();
      if (now - lastSoundTime >= 60) {
        // 100ms minimum delay between sounds
        playSound(soundKey);
        setLastSoundTime(now);
      }
    },
    [lastSoundTime, playSound],
  );

  // Set generated items on round start
  useEffect(() => {
    setGeneratedItems(useGenerateItems || []);
  }, [currentRound, useGenerateItems]);

  // Highlight (scale up) & play sound when spinner rolling
  const onUpdate = (latest: { x: number }) => {
    const newTile = Math.floor(Math.abs(latest.x) / (172 + gap));

    if (currentTile !== newTile) {
      // Play sound only if it's seat 0 OR if another seat is in golden spin mode (but not both)
      if (seat === 0 || (!goldenSpin && isGoldenSpinButNotZero)) {
        throttledPlaySound(SOUND_KEYS.BATTLES_CLICK);
      }

      if (newTile > activateItems) {
        setCurrentTile(newTile);
      }

      // Final tick always plays for all seats
      if (newTile >= 35) {
        playSound(SOUND_KEYS.BATTLES_CLICK);
      }
    }
  };

  // Calculated won amount for game ended
  const won = useMemo(() => {
    if (!user || !drops) return 0;
    let wonacc = 0;
    drops.forEach((drop, index) => {
      if (index - 1 < currentRound - 1) {
        wonacc += drop.price;
      }
    });
    return wonacc;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentRound, user]);

  // Modify the rendering logic to always show items in solo mode
  // const shouldShowItems = useMemo(() => {
  //   return isSolo || (!isPreparing && user);
  // }, [isSolo, isPreparing, user]);

  // Modify the completion state logic for solo mode
  // const showCompletionState = useMemo(() => {
  //   return useIsEnded && user && !isSolo;
  // }, [useIsEnded, user, isSolo]);

  return (
    <div
      className={twMerge(
        "grow-1 relative flex h-80 w-1/2 items-center justify-center overflow-hidden bg-dark-secondary max-md:h-32 max-md:w-full",
        propStyling,
      )}
    >
      {/* User details container */}
      {type !== "normal" && (
        <div
          className={twMerge(
            "absolute bg-dark-secondary/60 max-md:-left-8 max-md:-top-2 max-md:bottom-0 max-md:right-0 max-md:scale-75",
            seat === 0 && "left-6 top-6",
            seat === 1 && "right-6 top-6",
            seat === 2 && "bottom-6 left-6",
            seat === 3 && "bottom-6 right-6",
            (versus === "2vs2" || versus === "1vs1vs1vs1") &&
              seat === 1 &&
              "bottom-6 left-6 top-auto",
            (versus === "2vs2" || versus === "1vs1vs1vs1") &&
              seat === 2 &&
              "bottom-auto left-auto right-6 top-6",
          )}
        >
          <Avatar user={user as IBattleUser} total_won={won} seat={seat} />
        </div>
      )}
      {seat}
      {/* Visible selector for items */}
      {(!useIsEnded || !isPreparing) && (
        <Icons.SpinnerSelector
          className={
            !isSolo
              ? twMerge(
                  "absolute -top-2.5 z-40 h-[50px] rotate-180 self-center max-md:h-8",
                  slots === 2 && seat === 1 && "-bottom-2.5 top-auto",
                  slots === 3 && seat === 2 && "-bottom-2.5 top-auto",
                  ((slots === 4 && seat === 2) || seat === 3) &&
                    "-bottom-2.5 top-auto",
                  versus === "2vs2" && seat === 1 && "-bottom-2.5 top-auto",
                  versus === "2vs2" && seat === 2 && "-top-2.5 bottom-auto",
                  "max-md:bottom-auto max-md:top-0",
                )
              : "absolute -top-2.5 z-40 h-[50px] rotate-180 self-center max-md:h-8"
          }
        />
      )}
      {/* Animated Spinner element */}
      <div className="mask-me relative z-10 flex size-full items-center">
        {user && (
          <motion.div
            className="absolute left-1/2 flex h-full translate-x-[-1068px] items-center gap-6"
            onUpdate={onUpdate}
            id={`spinner-tape-${seat}`}
            ref={scope}
            style={{ x }}
          >
            {generatedItems &&
              !useIsEnded &&
              generatedItems.map((item, index) => (
                <div
                  key={`spinner-item-${index}-${seat}`}
                  className={twMerge(
                    `w-[172px] ${
                      winningItem && index === winningTile ? "" : ""
                    } `,
                    transitionGold &&
                      index === winningTile &&
                      "relative flex items-center justify-center",
                  )}
                >
                  {/* Gold item image & Animation */}
                  {item.id === -1 ? (
                    index === winningTile &&
                    currentTile === index &&
                    transitionGold ? (
                      <div className="relative flex size-[140px] items-center justify-center overflow-hidden">
                        <div className="gold-spin absolute scale-125"></div>
                      </div>
                    ) : (
                      <div className="relative flex h-full items-center justify-center">
                        <Image
                          src="/assets/v2/battle/golden_spin.webp"
                          alt="gold"
                          className={twMerge(
                            "w-[140px] transition-all duration-500 ease-in-out",
                            currentTile === index &&
                              index > activateItems &&
                              "scale-125",
                          )}
                          width={172}
                          height={172}
                        />
                      </div>
                    )
                  ) : (
                    <div className="relative flex h-full items-center justify-center">
                      {/* Regular item image  */}
                      {item.imageUrl && (
                        <Image
                          src={item.imageUrl}
                          alt="skin"
                          className={twMerge(
                            "absolute z-10 w-[140px] transition-all duration-300 ease-in-out",
                            `${item.name !== "GOLD" && "z-10 w-[140px]"}`,
                            currentTile === index &&
                              index > activateItems &&
                              "scale-125",
                            winningItem &&
                              index === winningTile &&
                              "invert-(0.02) absolute z-10 rotate-3 scale-150 brightness-125",
                          )}
                          width={item.name === "GOLD" ? 72 : 172}
                          height={item.name === "GOLD" ? 72 : 110}
                        />
                      )}

                      {/* Back item icon */}
                      <Icons.CsgoldVector
                        className="mask-me-down absolute z-[-1] h-[100px] w-full brightness-150"
                        style={{
                          color: `${getPriceColor(item.price, currentCrate.skins)}`,
                        }}
                      />
                      <Icons.CsgoldVector
                        className="absolute z-[-1] h-[100px] w-full opacity-50 blur-md brightness-150"
                        style={{
                          color: `${getPriceColor(item.price, currentCrate.skins)}`,
                        }}
                      />
                      {winningItem && index === winningTile && (
                        <motion.div
                          id={`winning-item-${seat}`}
                          className="absolute z-10 flex w-full flex-col items-center justify-center font-bold text-white opacity-0"
                          initial={{ y: 0, opacity: 0 }}
                          animate={{ y: 40, opacity: 1 }}
                        >
                          <span className="w-[200px] overflow-hidden truncate text-white">
                            {winningItem.name}
                          </span>
                          <span className="flex items-center justify-center gap-2 text-base text-primary">
                            <ChipsIcon />
                            <span>
                              <AnimatedNumber
                                value={winningItem.price}
                                formatter={commafy}
                              />
                            </span>
                          </span>
                        </motion.div>
                      )}
                    </div>
                  )}
                </div>
              ))}
          </motion.div>
        )}
        <div className="from-bg-secondary to-bg-secondary absolute size-full bg-gradient-to-r via-transparent"></div>
      </div>
      {/* EOS BLOCK PROMPT */}
      {isPreparing && !isSolo && (
        <div className="absolute z-20 max-md:scale-75">
          {(user && (
            <p className="text-xl font-semibold uppercase text-deposit-green/80">
              Ready
            </p>
          )) || (
            <div className="flex flex-col items-center justify-center gap-4">
              {!isSelf && (
                <span className="flex items-center justify-center gap-2 font-semibold text-primary">
                  <ChipsIcon />
                  <span>{commafy(joinPrice)}</span>
                </span>
              )}

              <Button
                onClick={onJoinOrCallBots}
                className="w-[96px] font-semibold uppercase"
                loading={joinLoading}
              >
                {isSelf ? "Call bot" : "Join"}
              </Button>
            </div>
          )}
        </div>
      )}
      {/* Game ended countup */}
      {useIsEnded && user && !isSolo && (
        <div
          className={twMerge(
            `absolute z-10 flex flex-col items-center justify-center font-bold text-deposit-green`,
            useIsEnded &&
              amountWon &&
              user &&
              amountWon(user.id) === 0 &&
              "text-skeleton-gray/50",
          )}
        >
          <span className="flex items-center gap-1">
            <Icons.Coin />
            <AnimatedNumber
              value={amountWon ? (amountWon(user.id) ?? 0) : 0}
              formatter={commafy}
            />
          </span>
          <span>
            {useIsEnded && user && ((amountWon && amountWon(user.id)) ?? 0) > 0
              ? "WON"
              : "LOST"}
          </span>
        </div>
      )}
      {/* Solo Case Prompt  */}
      {isSolo && (isPreparing || useIsEnded) && (
        <div className="absolute flex w-full items-center justify-center">
          <Image
            src={currentCrate.imageUrl}
            alt={currentCrate.name}
            width={172}
            height={172}
          />
        </div>
      )}
      {/* Spinner highlight */}

      <Image
        src={`/assets/v2/battle/${
          !isSolo
            ? user && state === "PREPARING"
              ? "spinner-highlight-ready.webp"
              : useIsEnded
                ? amountWon && amountWon(user?.id ?? "") === 0
                  ? "spinner-highlight-lost.webp"
                  : "spinner-highlight-ready.webp"
                : "spinner-highlight.webp"
            : "spinner-highlight.webp"
        }`}
        alt="Spinner Highlight"
        className={
          !isSolo
            ? twMerge(
                "absolute -top-6",
                slots === 2 && seat === 1 && "-bottom-2.5 top-auto rotate-180",
                slots === 3 && seat === 2 && "-bottom-2.5 top-auto rotate-180",
                ((slots === 4 && seat === 2) || seat === 3) &&
                  "-bottom-2.5 top-auto rotate-180",
                versus === "2vs2" &&
                  seat === 1 &&
                  "-bottom-2.5 top-auto rotate-180",
                versus === "2vs2" &&
                  seat === 2 &&
                  "-top-2.5 bottom-auto rotate-0",
              )
            : "absolute -top-6"
        }
        width={250}
        height={272}
      />
    </div>
  );
};

export default Spinner;

// Dummy item for gold
const goldDummyItem: ICaseSkin = {
  odds: 0,
  ticketEnd: 0,
  ticketStart: 0,
  id: -1,
  name: "Gold",
  imageUrl: "/assets/v2/battle/golden_spin.webp",
  rarity: "rare",
  price: 0,
};
