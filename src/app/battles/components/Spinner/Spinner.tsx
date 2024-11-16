// import "@/app/battles/components/mask-image.css";

import type { AnimationSequence } from "framer-motion";
import { motion, useAnimate, useAnimationControls } from "framer-motion";
import Image from "next/image";
import React, { useEffect, useMemo, useRef, useState } from "react";
import seedrandom from "seedrandom";
import { twMerge } from "tailwind-merge";

import Avatar from "@/app/battles/components/Avatar/Avatar";
import ChipsIcon from "@/assets/icons/coin.svg";
import AnimatedCounter from "@/components/AnimatedNumber/AnimatedNumber";
import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";
import { useBattleContext } from "@/contexts/BattleContext";
import type { IBattleUser, ICase, ICaseSkin } from "@/features/battles/types";
import { commafy } from "@/utils/commafy";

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
  useRoundElapseTime: number;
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
  useRoundElapseTime,
  joinPrice,
  goldenSpin,
  useIsEnded,
  drops,
  type,
  amountWon,
  propStyling,
  slots,
  versus,
}) => {
  const goldDummyItem: ICaseSkin = {
    odds: 0,
    ticketEnd: 0,
    ticketStart: 0,
    id: -1,
    name: "Gold",
    imageUrl: "https://s3.us-east-1.amazonaws.com/cdn.csgold.bet/assets/v2/battle/golden_spin.webp",
    rarity: "rare",
    price: 0,
  };

  const [scope, animate] = useAnimate();
  const [currentTile, setCurrentTile] = useState<number>(0);
  const [winningItem, setWinningItem] = useState<ICaseSkin | null>(null);
  const [generatedItems, setGeneratedItems] = useState<ICaseSkin[]>([]);

  // const dropSound = new Audio("/assets/sounds/drop.wav");
  const tickSound = new Audio(
    "https://s3.us-east-1.amazonaws.com/cdn.csgold.bet/assets/sound/battles/battles-click-sound.wav",
  );
  const chipsSound = new Audio(
    "https://s3.us-east-1.amazonaws.com/cdn.csgold.bet/assets/sound/battles/gold-bag.wav",
  );
  const controls = useAnimationControls();
  const spinnerTapeElement = document.getElementById(`spinner-tape-${seat}`);

  const previousTileRef = useRef<number>(-1);

  tickSound.volume = 0.08;
  chipsSound.volume = 0.1;

  // const controls = useAnimation();

  let joinBattle: (arg0: string, arg1: number) => Promise<any>;
  let callBots: (arg0: string) => Promise<any>;
  if (type !== "normal") {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    ({ joinBattle, callBots } = useBattleContext());
  }

  const onJoinOrCallBots = () => {
    if (type === "normal") {
      return; // Disable the functionality for "normal" type
    }

    if (isSelf) {
      callBots(battleId ?? "");
    } else {
      joinBattle(battleId ?? "", seat);
      console.log("Joining battle", battleId, seat);
    }
  };

  if (!user?.displayName) user = undefined;

  const isPreparing = state === "PREPARING";

  const useGenerateItems = useMemo(() => {
    if (currentRound === -1 || !currentCrate || !user || !winning_item) return;

    // Create a deterministic seed string
    const seed = `${battleId}-${currentCrate.id}-${currentRound}-${seat}`;
    const rng = seedrandom(seed);

    const items = Array.from({ length: numberOfItems }, (_, i) => {
      // Generate a deterministic random number for each position
      // Using the index in the seed ensures different but consistent values
      const positionSeed = `${seed}-position-${i}`;
      const positionRng = seedrandom(positionSeed);
      const randomNumber = positionRng();

      let cumulativeWeight = 0;

      // Handle winning tile separately to ensure consistency
      if (i === winningTile) {
        if (goldenSpin) {
          return winning_item.ticketEnd - winning_item.ticketStart <= 10000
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
            return item.ticketEnd - item.ticketStart <= 10000 ? goldDummyItem : item;
          }
          return item;
        }
      }

      // Fallback return (shouldn't normally reach here)
      return currentCrate.skins[0];
    });

    console.log(items, "items")

    return items;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    battleId,
    currentCrate?.id,
    currentRound,
    seat,
    winning_item,
    winningTile
  ]);

  // This is for the golden spin
  // const useRoundDuration = useMemo(() => {
  //   if (goldenSpin && winning_item) {
  //     return winning_item?.price >= currentCrate.price * 2 ? 20000 : 10000;
  //   }
  //   return 10000;
  // }, [goldenSpin, winning_item, currentCrate.price]);

  const useSpinnerElapsedTime = useMemo(() => {
    if (goldenSpin && winning_item) {
      return winning_item.ticketEnd - winning_item.ticketStart <= 10000
        ? useRoundElapseTime
        : useRoundElapseTime - 10000 > 0
          ? useRoundElapseTime - 10000
          : 0;
    }
    return useRoundElapseTime;
  }, [goldenSpin, winning_item, useRoundElapseTime, currentCrate.price]);

  useEffect(() => {
    setGeneratedItems(useGenerateItems || []);
  }, [currentRound, useGenerateItems, useSpinnerElapsedTime]);

  useEffect(() => {
    if (currentRound === -1 || !winning_item || useSpinnerElapsedTime <= 1000)
      return;

    const rng = seedrandom(
      `${battleId}-${currentCrate}-${seat}-${currentRound}-${currentCrate.id}`,
    );
    const totalDistance =
      (172 + gap) * winningTile +
      86 +
      Math.floor(rng() * (172 + gap)) -
      (86 + gap);

    const sequence: AnimationSequence = [
      // Reset x position to -960 instantly (no duration)
      [`#spinner-tape-${seat}`, { x: -960 }, { duration: 0, at: 0 }],
      // Animate in the spinner from x=-960 to a visible starting point
      [
        `#spinner-tape-${seat}`,
        { x: -768 },
        { duration: 0.3, type: "spring", at: 0 },
      ],
      // Animate the spinner tape to the calculated distance for the winning tile
      [
        `#spinner-tape-${seat}`,
        { x: -totalDistance },
        {
          duration: 7,
          at: 0.3,
          ease: [0.28, 0.75, 0.38, 0.99],
        },
      ],
      // Small bounce to land precisely on the winning tile
      [
        `#spinner-tape-${seat}`,
        { x: -((172 + gap) * winningTile + 86) },
        {
          duration: 0.3,
          at: 7.3,
          ease: "easeInOut",
        },
      ],
    ];

    animate(sequence);
    // animation.then(() => {});

    const showWinningItemTimeout = 1600;

    setTimeout(
      () => {
        setWinningItem(winning_item);
        if (seat === 0 || seat === undefined) {
          chipsSound.currentTime = 0;
          chipsSound.play();
        }
      },
      useSpinnerElapsedTime - showWinningItemTimeout <= 0
        ? 0
        : useSpinnerElapsedTime - showWinningItemTimeout,
    );

    setTimeout(() => {
      setWinningItem(null);
    }, useSpinnerElapsedTime);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [generatedItems, currentRound, winning_item]);

  const onUpdate = (latest: {
    x: number;
    y: number;
    z: number;
    scale: number;
  }) => {
    const newTile = Math.floor(Math.abs(latest.x) / (172 + gap));

    if (currentTile !== newTile && newTile >= activateItems) {
      setCurrentTile(newTile);
    }
    if (currentTile !== newTile) {
      if (seat == 0) {
        tickSound.play();
      }
      if (newTile > activateItems) {
        setCurrentTile(newTile);
      }
      if (newTile >= 35) {
        tickSound.currentTime = 0;
        tickSound.play();
      }
    }
  };

  const won = useMemo(() => {
    if (!user || !drops) return [0];
    let wonacc = 0;
    drops.forEach((drop, index) => {
      if (index - 1 < currentRound - 1) {
        wonacc += drop.price;
      }
    });
    return [wonacc.toFixed(2)];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentRound, user]);

  return (
    // <div
    //   className={`spinner ${
    //     user && state === "PREPARING"
    //       ? "won-spinner"
    //       : useIsEnded
    //         ? amountWon && amountWon(user?.id ?? "") === 0
    //           ? "lost-spinner"
    //           : "won-spinner"
    //         : ""
    //   }`}
    //   ref={scope}
    // >
    <div
      className={twMerge(
        "grow-1 relative flex h-80 w-1/2 items-center justify-center overflow-hidden bg-dark-secondary",
        propStyling,
      )}
      ref={scope}
    >
      {/* <div className="absolute font-bold text-white bottom-12">{seat}</div> */}


      {type !== "normal" && (
        <div
          // className={`${
          //   useIsEnded && user && amountWon && amountWon(user.id) === 0 && "dim"
          // }`}
          className={twMerge(
            "absolute bg-dark-secondary/60",
            seat === 0 && "left-6 top-6",
            seat === 1 && "right-6 top-6",
            seat === 2 && "bottom-6 left-6",
            seat === 3 && "bottom-6 right-6",
            versus === "2vs2" && seat === 1 && "bottom-6 left-6 top-auto",
            versus === "2vs2" &&
              seat === 2 &&
              "bottom-auto left-auto right-6 top-6",
          )}
        >
          <Avatar
            user={user as IBattleUser}
            total_won={won.toString()}
            seat={seat}
          />
        </div>
      )}
      {/* {mode} */}
      <Icons.SpinnerSelector
        className={twMerge(
          "absolute -top-2.5 z-40 h-[50px] rotate-180 self-center",
          slots === 2 && seat === 1 && "-bottom-2.5 top-auto",
          slots === 3 && seat === 2 && "-bottom-2.5 top-auto",
          ((slots === 4 && seat === 2) || seat === 3) && "-bottom-2.5 top-auto",
          versus === "2vs2" && seat === 1 && "-bottom-2.5 top-auto",
          versus === "2vs2" && seat === 2 && "-top-2.5 bottom-auto",
        )}
      />
      <div className="relative z-10 flex items-center mask-me size-full">
        {/* <div className="w-px h-20 bg-gold-main" /> */}
        {/* <div className="spinner-selector flipped" /> */}
        <div className="absolute from-bg-secondary to-bg-secondary size-full bg-gradient-to-r via-transparent"></div>
        {user && (
          <motion.div
            className="absolute left-1/2 flex h-full -translate-x-[1068px] items-center gap-6"
            onUpdate={onUpdate}
            id={`spinner-tape-${seat}`}
          >
            {generatedItems &&
              !useIsEnded &&
              generatedItems.map((item, index) => (
                <div
                  key={`spinner-item-${index}`}
                  className={twMerge(
                    `w-[172px] ${
                      winningItem && index === winningTile ? "" : ""
                    } `,
                  )}
                >
                  {item.id === -1 ? (
                    index === winningTile &&
                    currentTile === index &&
                    winningItem ? (
                      <div className="gold-spin">
                      </div>
                    ) : (
                      <div className="relative flex items-center justify-center h-full">
                        <Image
                          src="https://s3.us-east-1.amazonaws.com/cdn.csgold.bet/assets/v2/battle/golden_spin.webp"
                          alt="gold"
                          className="w-[140px]"
                          width={96}
                          height={96}
                        /> 
                        </div>
                    )
                  ) : (
                    <div className="relative flex items-center justify-center h-full">
                      <Image
                        src={item.imageUrl ? item.imageUrl : ""}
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
                      <Image
                        src="/assets/img/games/battles/icon.svg"
                        alt="icon"
                        className="absolute -z-[1] h-[80px]"
                        width={128}
                        height={128}
                      />
                      {winningItem && index === winningTile && (
                        <motion.div
                          id={`winning-item-${seat}`}
                          className="absolute z-10 flex flex-col items-center justify-center w-full font-bold text-white opacity-0 "
                          initial={{ y: 0, opacity: 0 }}
                          animate={{ y: 40, opacity: 1 }}
                        >
                          <span className="w-[200px] overflow-hidden truncate text-white">
                            {winningItem.name}
                          </span>
                          <span className="flex items-center justify-center gap-2 text-base text-primary">
                            <ChipsIcon />
                            {winningItem.price.toFixed(2)}
                          </span>
                        </motion.div>
                      )}
                    </div>
                  )}
                </div>
              ))}
          </motion.div>
        )}
      </div>
      {/* spinner-preparing */}
      {isPreparing && (
        <div className="absolute z-20">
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

              <Button onClick={onJoinOrCallBots} className="w-[96px] font-semibold uppercase">
                {isSelf ? "Call Bots" : "Join"}
              </Button>
            </div>
          )}
        </div>
      )}
      {useIsEnded && user && (
        <div
          className={twMerge(
            `absolute z-10 flex flex-col items-center justify-center font-bold text-deposit-green`,
            useIsEnded &&
              amountWon &&
              amountWon(user.id) === 0 &&
              "text-skeleton-gray/50",
          )}
        >
          <span className="flex items-center gap-1">
            <Icons.Coin />
            <AnimatedCounter
              from={0}
              to={amountWon ? (amountWon(user.id) ?? 0) : 0}
              decimalPlaces={2}
            />
          </span>
          <span>
            {useIsEnded && ((amountWon && amountWon(user.id)) ?? 0) > 0
              ? "WON"
              : "LOST"}
          </span>
        </div>
      )}
      {/* Spinner highlight */}
      <Image
        src={`/assets/v2/battle/${
          user && state === "PREPARING"
            ? "spinner-highlight-ready.webp"
            : useIsEnded
              ? amountWon && amountWon(user?.id ?? "") === 0
                ? "spinner-highlight-lost.webp"
                : "spinner-highlight-ready.webp"
              : "spinner-highlight.webp"
        }`}
        alt="Spinner Highlight"
        className={twMerge(
          "absolute -top-6",
          slots === 2 && seat === 1 && "-bottom-2.5 top-auto rotate-180",
          slots === 3 && seat === 2 && "-bottom-2.5 top-auto rotate-180",
          ((slots === 4 && seat === 2) || seat === 3) &&
            "-bottom-2.5 top-auto rotate-180",
          versus === "2vs2" && seat === 1 && "-bottom-2.5 top-auto rotate-180",
          versus === "2vs2" && seat === 2 && "-top-2.5 bottom-auto rotate-0",
        )}
        width={250}
        height={272}
      />
    </div>
  );
};

export default Spinner;
