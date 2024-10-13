import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { IBattleUser, ICase, ICaseSkin } from "@/features/battles/types";
import "@/app/battles/components/Spinner/Spinner.scss";
// import {
//   AnimationSequence,
//   cubicBezier,
//   motion,
//   useAnimation,
//   useMotionValue,
// } from "framer-motion";
import { animate } from "framer-motion/dom";
import {
  AnimationSequence,
  cubicBezier,
  motion, useAnimate,
  useAnimationControls,
} from "framer-motion";
import Image from "next/image";
import ChipsIcon from "@/assets/icons/chips.svg";
import { commafy } from "@/utils/commafy";
import { Button } from "@/components/Button";
import { useBattleContext } from "@/contexts/BattleContext";
import seedrandom from "seedrandom";
import Avatar from "@/app/battles/components/Avatar/Avatar";
// import anime from "animejs";

type ISpinnerProps = {
  items?: ICaseSkin[];
  winning_item?: ICaseSkin;
  user?: IBattleUser;
  total_won?: string;
  state: string;
  isSelf?: boolean;
  seat: number;
  battleId: string;
  currentCrate: ICase;
  currentRound: number;
  isRolling: boolean;
  useRoundElapseTime: number;
  joinPrice: number;
  useIsEnded: boolean;
  isRollingSecond: boolean;
  roundDuration: number;
  goldenSpin: boolean;
};

const activateItems = 15;
const gap = 24;
const totalTickets = 99000;
const numberOfItems = 40;
const winningTile = 35;

const throttle = (func, limit) => {
  let lastFunc;
  let lastRan;
  return function (...args) {
    if (!lastRan) {
      func(...args);
      lastRan = Date.now();
    } else {
      clearTimeout(lastFunc);
      lastFunc = setTimeout(function () {
        if (Date.now() - lastRan >= limit) {
          func(...args);
          lastRan = Date.now();
        }
      }, limit - (Date.now() - lastRan));
    }
  };
};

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
  roundDuration,
  joinPrice,
  useIsEnded,
  goldenSpin
}) => {
  const goldDummyItem: ICaseSkin = {
    odds: 0,
    ticketEnd: 0,
    ticketStart: 0,
    id: -1,
    name: "Gold",
    imageUrl: "/assets/img/games/cases/gold.png",
    rarity: "rare",
    price: 0,
  };

  const [currentTile, setCurrentTile] = useState<number>(0);
  const [winningItem, setWinningItem] = useState<ICaseSkin | null>(null);
  const [generatedItems, setGeneratedItems] = useState([]);
  // const throttleSetTile = useRef(
  //     throttle((newTile) => setCurrentTile(newTile), 100) // Throttling updates to 100ms
  // ).current;
  // const x = useMotionValue(0);
  // const tickSound = new Audio("/assets/sounds/tick5.wav");
  const dropSound = new Audio("/assets/sounds/drop.wav");
  const tickSound = new Audio("/assets/sounds/tick6.wav");
  const goldSound = new Audio("/assets/sounds/gold.mp3");
  const controls = useAnimationControls();
  const spinnerTapeElement = document.getElementById(`spinner-tape-${seat}`);
  const [progress, setProgress] = useState(0);

  // const [scope, animate] = useAnimate()

  const previousTileRef = useRef<number>(-1);
  tickSound.volume = 0.08;
  dropSound.volume = 0.1;

  // const controls = useAnimation();
  const { joinBattle, callBots } = useBattleContext();
  const rng = seedrandom(`${battleId}-${currentCrate}-${seat}`);

  if (!user?.displayName) user = undefined;

  const isPreparing = state === "PREPARING";

  const onJoinOrCallBots = () => {
    if (isSelf) {
      callBots(battleId);
    } else {
      joinBattle(battleId, seat);
    }
  };

  const useGenerateItems = useMemo(() => {
    if (currentRound === -1 || !currentCrate || !user || !winning_item) return;

    // Create a deterministic seed string
    const seed = `${battleId}-${currentCrate.id}-${currentRound}-${seat}`;
    const rng = seedrandom(seed);

    let items = Array.from({ length: numberOfItems }, (_, i) => {
      // Generate a deterministic random number for each position
      // Using the index in the seed ensures different but consistent values
      const positionSeed = `${seed}-position-${i}`;
      const positionRng = seedrandom(positionSeed);
      const randomNumber = positionRng();

      let cumulativeWeight = 0;

      // Handle winning tile separately to ensure consistency
      if (i === winningTile) {
        if (goldenSpin) {
          return winning_item?.price > currentCrate.price * 2
            ? goldDummyItem
            : winning_item;
        }
        return winning_item
      }

      // Regular item selection with weighted probability
      for (const item of currentCrate.items) {
        cumulativeWeight += (item.ticketEnd - item.ticketStart) / totalTickets;

        if (randomNumber <= cumulativeWeight) {
          if (goldenSpin) {
            return item.price > currentCrate.price * 2 ? goldDummyItem : item;
          }
          return item
        }
      }

      // Fallback return (shouldn't normally reach here)
      return currentCrate.items[0];
    });

    return items;
  }, [
    battleId,
    currentCrate?.id,
    currentRound,
    seat,
    winning_item,
    winningTile,
  ]);

  const useGenerateGoldItems = useMemo(() => {
    if (currentRound === -1 || !currentCrate || !user) return;

    // Use a different seed for gold items to avoid correlation with regular items
    const seed = `${battleId}-${currentCrate.id}-${currentRound}-${seat}-gold`;
    const rng = seedrandom(seed);

    const goldenItems = currentCrate.items.filter(
      (item) => item.price > currentCrate.price * 2
    );

    let items = Array.from({ length: numberOfItems }, (_, i) => {
      // Generate deterministic random index for each position
      const positionSeed = `${seed}-position-${i}`;
      const positionRng = seedrandom(positionSeed);
      const randomIndex = Math.floor(positionRng() * goldenItems.length);

      return goldenItems[randomIndex];
    });

    return items;
  }, [battleId, currentCrate?.id, currentRound, seat]);

  const useRoundDuration = useMemo(() => {
    if (goldenSpin) {
      return winning_item?.price >= currentCrate.price * 2 ? 20000 : 10000;
    }
    return 10000
  }, [currentRound, winning_item, currentCrate]);

  const useSpinnerElapsedTime = useMemo(() => {
    if (goldenSpin) {
      return winning_item?.price >= currentCrate.price * 2
          ? useRoundElapseTime
          : useRoundElapseTime - 10000 > 0
              ? useRoundElapseTime - 10000
              : 0;
    }
    return useRoundElapseTime
  }, [useRoundDuration, currentRound]);

  useEffect(() => {
    setGeneratedItems(useGenerateItems)
    // if (useRoundDuration === 20000 && useSpinnerElapsedTime <= 10000) {
    //   setGeneratedItems(useGenerateGoldItems);
    // } else {
    //   setGeneratedItems(useGenerateItems);
    // }
  }, [currentRound, useSpinnerElapsedTime]);

  useEffect(() => {
    if (currentRound === -1) return
    console.log('STARTING SPINNER')
    console.log(useSpinnerElapsedTime, useRoundDuration, seat, currentRound)
    // const seed = `${battleId}-${currentCrate.id}-${currentRound}-${seat}-sequence`;
    // const rng = seedrandom(seed);
    //
    // console.log((172 + gap) * winningTile);
    //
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
          type: "spring",
          ease: "easeInOut",
        },
      ],
      [
        `#spinner-tape-${seat}`,
        { background: '' },
        {
          delay: 2.4,
          at: 7.6
        },
      ]
    ];
    //
    // const goldenSequence: AnimationSequence = [
    //     ...sequence,
    //   // Reset x position to -960 instantly (no duration)
    //   [`#spinner-tape-${seat}`, { x: -960 }, { duration: 0, at: 10 }],
    //   // Animate in the spinner from x=-960 to a visible starting point
    //   [
    //     `#spinner-tape-${seat}`,
    //     { x: -768 },
    //     { duration: 0.3, type: "spring", at: 10},
    //   ],
    //   // Animate the spinner tape to the calculated distance for the winning tile
    //   [
    //     `#spinner-tape-${seat}`,
    //     { x: -totalDistance },
    //     {
    //       duration: 7,
    //       at: 10.3,
    //       ease: [0.28, 0.75, 0.38, 0.99],
    //     },
    //   ],
    //   // Small bounce to land precisely on the winning tile
    //   [
    //     `#spinner-tape-${seat}`,
    //     { x: -((172 + gap) * winningTile + 86) },
    //     {
    //       duration: 0.3,
    //       at: 17.3,
    //       type: "spring",
    //       ease: "easeInOut",
    //     },
    //   ],
    //   [
    //     `#spinner-tape-${seat}`,
    //     { background: '' },
    //     {
    //       duration: 2.4,
    //       at: 17.6
    //     },
    //   ]
    // ]
    //
    // console.log(winning_item?.price >= currentCrate.price * 2)
    //
    // winning_item?.price >= currentCrate.price * 2 ? goldenSequence :
        animate(sequence, { duration: useSpinnerElapsedTime / 1000 });
    //

  }, [generatedItems, currentRound, winning_item]);

  // useEffect(() => {
  //   console.log('--------------')
  //   console.log(currentCrate)
  //   console.log(winning_item)
  //   console.log('--------------')
  // }, [currentCrate, winning_item])



  return (
    <div className={`spinner ${user && state !== "FINISHED" && "ready"}`}>
      <Avatar user={user as IBattleUser} total_won={(100).toString()} />
      {/*<div className={"gold-spin"}>*/}
      {/*  <div></div>*/}
      {/*</div>*/}
      <div className="spinner-mask">
        <div className="spinner-selector"></div>
        <div className="spinner-selector flipped"></div>

        {user && (
          <motion.div
            className="spinner-tape"
            // ref={scope}
            id={`spinner-tape-${seat}`}
          >
            {generatedItems &&
              generatedItems.map((item, index) => (
                <div
                  key={`spinner-item-${index}`}
                  className={`
                    spinner-item
                    ${
                      currentTile === index &&
                      index > activateItems &&
                      "scale-up"
                    } 
                    ${
                      winningItem && index === winningTile ? "winning-item" : ""
                    }
                  `}
                >
                  {item.id === -1 ? (
                    index === winningTile &&
                    currentTile === index &&
                    winningItem ? (
                      <div className={"gold-spin"}>
                        <div></div>
                      </div>
                    ) : (
                      <Image
                        src="/assets/img/battles/gold.png"
                        alt="gold"
                        // className="item-img"
                        width={96}
                        height={96}
                      />
                    )
                  ) : (
                    <>
                      <Image
                        src={item.imageUrl ? item.imageUrl : ""}
                        alt="skin"
                        className="item-img"
                        width={172}
                        height={110}
                      />
                      <Image
                        src="/assets/img/games/battles/icon.svg"
                        alt="icon"
                        className="icon"
                        width={72}
                        height={72}
                      />
                    </>
                  )}
                  {winningItem &&
                    index === winningTile &&
                    winningItem.id !== -1 && (
                      <div
                          id={`winning-item-${seat}`}
                      // initial={{ opacity: 0, scale: 1, y: 70 }}
                      // animate={{ opacity: 1, y: 60, scale: 1 }}
                      // transition={{ delay: 0.1 }}
                      >
                        <span>{winningItem.name}</span>
                        <span className="cost gradient-primary">
                          <ChipsIcon />
                          {winningItem.price.toFixed(2)}
                        </span>
                      </div>
                    )}
                </div>
              ))}
          </motion.div>
        )}
      </div>
      {isPreparing && (
        <div className="spinner-preparing">
          {(user && <p className="ready">Ready</p>) || (
            <div className="join">
              {!isSelf && (
                <span className="cost">
                  <ChipsIcon />
                  <span>{commafy(joinPrice)}</span>
                </span>
              )}

              <Button type="primary" onClick={onJoinOrCallBots}>
                {isSelf ? "CALL BOTS" : "JOIN"}
              </Button>
            </div>
          )}
        </div>
      )}

      <Image
        src={`/assets/img/games/battles/${
          user && state !== "FINISHED"
            ? "spinner-highlight-ready.png"
            : "spinner-highlight.png"
        }`}
        alt="Spinner Highlight"
        className="spinner-highlight"
        width={173}
        height={272}
      />
    </div>
  );
};

export default Spinner;
