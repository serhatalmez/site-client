import React, { useEffect, useMemo, useRef, useState } from "react";
import { IBattleUser, ICase, ICaseSkin } from "@/features/battles/types";
import "@/app/battles/components/Spinner/Spinner.scss";
// import {
//   AnimationSequence,
//   cubicBezier,
//   motion,
//   useAnimation,
//   useMotionValue,
// } from "framer-motion";
import {
  AnimationSequence,
  cubicBezier,
  motion,
  useAnimate,
  useAnimationControls,
} from "framer-motion";
import Image from "next/image";
import ChipsIcon from "@/assets/icons/chips.svg";
import { commafy } from "@/utils/commafy";
import { Button } from "@/components/Button";
import { useBattleContext } from "@/contexts/BattleContext";
import seedrandom from "seedrandom";
import Avatar from "@/app/battles/components/Avatar/Avatar";
import AnimatedCounter from "@/components/AnimatedNumber/AnimatedNumber";
// import anime from "animejs";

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
  versus?: () => string;
  amountWon?: (id: string) => number | undefined;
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
  versus,
  amountWon,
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

  const [scope, animate] = useAnimate();
  const [currentTile, setCurrentTile] = useState<number>(0);
  const [winningItem, setWinningItem] = useState<ICaseSkin | null>(null);
  const [generatedItems, setGeneratedItems] = useState<ICaseSkin[]>([]);

  // const dropSound = new Audio("/assets/sounds/drop.wav");
  const tickSound = new Audio(
    "https://s3.us-east-1.amazonaws.com/cdn.csgold.bet/assets/sound/battles/battles-click-sound.wav"
  );
  const chipsSound = new Audio(
    "https://s3.us-east-1.amazonaws.com/cdn.csgold.bet/assets/sound/battles/gold-bag.wav"
  );
  const controls = useAnimationControls();
  const spinnerTapeElement = document.getElementById(`spinner-tape-${seat}`);

  const previousTileRef = useRef<number>(-1);
  tickSound.volume = 0.08;
  chipsSound.volume = 0.1;

  // const controls = useAnimation();

  let joinBattle: (arg0: string, arg1: number) => Promise<any>,
    callBots: (arg0: string) => Promise<any>;
  if (type !== "normal") {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    ({ joinBattle, callBots } = useBattleContext());
  }

  const onJoinOrCallBots = () => {
    if (type === "normal") {
      return; // Disable the functionality for "normal" type
    }

    if (isSelf) {
      callBots(battleId ?? "").then((r) => console.log(r));
    } else {
      joinBattle(battleId ?? "", seat).then((r) => console.log(r));
    }
  };

  if (!user?.displayName) user = undefined;

  const isPreparing = state === "PREPARING";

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
        return winning_item;
      }

      // Regular item selection with weighted probability
      // @ts-ignore
      for (const item of currentCrate.items) {
        cumulativeWeight += (item.ticketEnd - item.ticketStart) / totalTickets;

        if (randomNumber <= cumulativeWeight) {
          if (goldenSpin) {
            return item.price > currentCrate.price * 2 ? goldDummyItem : item;
          }
          return item;
        }
      }

      // Fallback return (shouldn't normally reach here)
      // @ts-ignore
      return currentCrate.items[0];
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

  const useGenerateGoldItems = useMemo(() => {
    if (currentRound === -1 || !currentCrate || !user) return;

    // Use a different seed for gold items to avoid correlation with regular items
    const seed = `${battleId}-${currentCrate.id}-${currentRound}-${seat}-gold`;
    const rng = seedrandom(seed);

    // @ts-ignore
    const goldenItems = currentCrate.items.filter(
      // @ts-ignore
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [battleId, currentCrate?.id, currentRound, seat]);

  const useRoundDuration = useMemo(() => {
    if (goldenSpin && winning_item) {
      return winning_item?.price >= currentCrate.price * 2 ? 20000 : 10000;
    }
    return 10000;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentRound, winning_item, currentCrate]);

  const useSpinnerElapsedTime = useMemo(() => {
    if (goldenSpin && winning_item) {
      return winning_item?.price >= currentCrate.price * 2
        ? useRoundElapseTime
        : useRoundElapseTime - 10000 > 0
          ? useRoundElapseTime - 10000
          : 0;
    }
    return useRoundElapseTime;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [useRoundDuration, currentRound]);


  useEffect(() => {
    setGeneratedItems(useGenerateItems || []);
    // if (useRoundDuration === 20000 && useSpinnerElapsedTime <= 10000) {
    //   setGeneratedItems(useGenerateGoldItems);
    // } else {
    //   setGeneratedItems(useGenerateItems);
    // }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentRound, useSpinnerElapsedTime]);

  useEffect(() => {
    if (currentRound === -1 || !winning_item || useSpinnerElapsedTime <= 1000)
      return;
    console.log(useSpinnerElapsedTime);
    const rng = seedrandom(
      `${battleId}-${currentCrate}-${seat}-${currentRound}-${currentCrate.id}`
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

    const animation = animate(sequence, {
      //@ts-ignore
      duration:
        useSpinnerElapsedTime / 1000 - 3 <= 0
          ? 0
          : useSpinnerElapsedTime / 1000 - 3,
    });

    // animation.then(() => {});
    setTimeout(
      () => {
        setWinningItem(winning_item);
        if (seat === 0 || seat === undefined) {
          chipsSound.currentTime = 0;
          chipsSound.play();
        }
      },
      useSpinnerElapsedTime - 3000 <= 0 ? 0 : useSpinnerElapsedTime - 3000
    );

    setTimeout(() => {
      setWinningItem(null);
    }, useSpinnerElapsedTime);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [generatedItems, currentRound, winning_item]);

  const onUpdate = (latest: any) => {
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
      if (index - 1 < (useIsEnded ? drops.length : currentRound)) {
        wonacc += drop.price;
      }
    });
    return [wonacc.toFixed(2)];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentCrate, user, useIsEnded]);

  useEffect(() => {
    console.log(
      "checking",
      useIsEnded,
      state,
      amountWon && user && amountWon(user.id),
      user && "true",
      seat
    );
  }, [useIsEnded, state, amountWon, user]);

  return (
    <div
      className={`spinner ${
        user && state === "PREPARING"
          ? "won-spinner"
          : useIsEnded
            ? amountWon && amountWon(user?.id ?? "") === 0
              ? "lost-spinner"
              : "won-spinner"
            : ""
      }`}
      style={{ order: ` ${versus && user?.seat && versus() === '2vs2' && (user?.seat === 0 ? 0 : user?.seat === 1 ? 2 : user?.seat === 2 ? 1 : user?.seat === 3 && 3)}`}}
      ref={scope}
    >
      {type !== "normal" && (
        <div
          className={`${
            useIsEnded && user && amountWon && amountWon(user.id) === 0 && "dim"
          }`}
        >
          <Avatar user={user as IBattleUser} total_won={won.toString()} />
        </div>
      )}

      <div className="spinner-mask">

        <div className="spinner-selector"></div>
        <div className="spinner-selector flipped"></div>

        {user && (
          <motion.div
            className="spinner-tape"
            onUpdate={onUpdate}
            id={`spinner-tape-${seat}`}
          >
            {generatedItems &&
              !useIsEnded &&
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
                        className={`${item.name !== "GOLD" && "item-img"}`}
                        width={item.name === "GOLD" ? 72 : 172}
                        height={item.name === "GOLD" ? 72 : 110}
                      />
                      <Image
                        src="/assets/img/games/battles/icon.svg"
                        alt="icon"
                        className="icon-gold"
                        width={128}
                        height={128}
                      />
                    </>
                  )}

                  {winningItem &&
                    index === winningTile &&
                    winningItem.id !== -1 && (
                      <motion.div
                        id={`winning-item-${seat}`}
                        initial={{ y: 0, opacity: 0 }}
                        animate={{ y: 40, opacity: 1 }}
                        className="item-prompt"
                      >
                        <span className="item-name">{winningItem.name}</span>
                        <span className="cost gradient-primary">
                          <ChipsIcon />
                          {winningItem.price.toFixed(2)}
                        </span>
                      </motion.div>
                    )}
                  {item.name === "GOLD" && item.id !== winningItem?.id && (
                    <div className={"chip-price gradient-primary"}>
                      {commafy(item.price)}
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
      {useIsEnded && user && (
        <div
          className={`count-up ${
            useIsEnded && amountWon && amountWon(user.id) === 0 && "lost"
          }`}
        >
          <span className="gradient-primary price">
            <ChipsIcon />
            <AnimatedCounter
              from={0}
              to={amountWon ? (amountWon(user.id) ?? 0) : 0}
              decimalPlaces={2}
            />
          </span>
          <span className={``}>
            {useIsEnded && ((amountWon && amountWon(user.id)) ?? 0) > 0
              ? "WON"
              : "LOST"}
          </span>
        </div>
      )}
      <Image
        src={`/assets/img/games/battles/${
          user && state === "PREPARING"
            ? "spinner-highlight-ready.png"
            : useIsEnded
              ? amountWon && amountWon(user?.id ?? "") === 0
                ? "spinner-highlight-lost.png"
                : "spinner-highlight-ready.png"
              : "spinner-highlight.png"
        }`}
        // src={`/assets/img/games/battles/spinner-highlight.png`}
        alt="Spinner Highlight"
        className="spinner-highlight"
        width={173}
        height={272}
      />
    </div>
  );
};

export default Spinner;
