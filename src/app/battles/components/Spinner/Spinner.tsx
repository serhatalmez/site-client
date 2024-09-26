import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { IBattleUser, ICaseSkin } from "@/features/battles/types";
import "@/app/battles/components/Spinner/Spinner.scss";
import {
  animate,
  AnimationSequence,
  cubicBezier,
  motion,
  useMotionValue,
} from "framer-motion";
import Image from "next/image";
import ChipsIcon from "@/assets/icons/chips.svg";
import { commafy } from "@/utils/commafy";
import { Button } from "@/components/Button";
import { useBattleContext } from "@/contexts/BattleContext";
import seedrandom from "seedrandom";
import Avatar from "@/app/battles/components/Avatar/Avatar";

type ISpinnerProps = {
  items?: ICaseSkin[];
  winning_item?: ICaseSkin;
  user?: IBattleUser;
  total_won?: string;
  state: string;
  isSelf?: boolean;
  seat: number;
  battleId: string;
  currentCrate: number;
  isRolling: boolean;
  elapsed_time: number;
  joinPrice: number;
  useIsEnded: boolean;
  winningTile?: number;
  numberOfItems?: number;
  isRollingSecond: boolean;
};

const activateItems = 30;
const gap = 24;

const Spinner: React.FC<ISpinnerProps> = ({
  items,
  winning_item,
  user,
  isSelf,
  state,
  seat,
  battleId,
  isRolling,
  currentCrate,
  elapsed_time,
  joinPrice,
  useIsEnded,
  winningTile,
  numberOfItems,
  isRollingSecond,
}) => {
  const [currentTile, setCurrentTile] = useState<number>(0);
  const [winningItem, setWinningItem] = useState<ICaseSkin | null>(null);
  const x = useMotionValue(0);
  // const tickSound = new Audio("/assets/sounds/tick5.wav");
  const dropSound = new Audio("/assets/sounds/drop.wav");
  const tickSound = new Audio("/assets/sounds/tick6.wav");
  const goldSound = new Audio("/assets/sounds/gold.mp3");
  const previousTileRef = useRef<number>(-1);
  tickSound.volume = 0.08;
  dropSound.volume = 0.1;


  const { joinBattle, callBots } = useBattleContext();

  if (!user?.displayName) user = undefined;

  const isPreparing = state === "PREPARING";

  const onJoinOrCallBots = () => {
    if (isSelf) {
      callBots(battleId);
    } else {
      joinBattle(battleId, seat);
    }
  };

  // const duration = useCallback(() => {
  //     return isRollingSecond ? elapsed_time >
  // }, [items]);

    const spin = (items: ICaseSkin[], result: any, isSecondSpin = false) => {
        // setWinningItem(null);

        console.log('SPINNING', seat, isSecondSpin, elapsed_time)

        const rng = seedrandom(
            `${battleId}-${currentCrate}-${isRollingSecond}${seat}`
        );
        let totalDistance = 0;

        const duration = 7000

        // console.log('RUNNING THE SPINNER ANIMATION AT ', seat, duration)
        // setTimeout(() => {
        //     if (elapsed_time > ) setWinningItem(null);
        // }, duration);



        // console.log(duration, elapsed_time, isSecondSpin, seat, 'DURATION-SPINNER')
        // Calculate the total distance to move based on the winning tile
        totalDistance =
            (172 + gap) * winningTile +
            86 +
            Math.floor(rng() * (172 + gap)) -
            (86 + gap);



        const sequence: AnimationSequence = [
            // Reset x position to -960 instantly (no duration)
            [`#spinner-tape-${seat}`, { x: -960, opacity: 0 }, { duration: 0 }],
            // Animate in the spinner from x=-960 to a visible starting point
            [`#spinner-tape-${seat}`, { x: -768, opacity: [0, 1] }, { duration: 0.3, type: "spring" }],
            // Animate the spinner tape to the calculated distance for the winning tile
            [
                `#spinner-tape-${seat}`,
                { x: -totalDistance },
                {
                    duration: duration / 1000,
                    ease: cubicBezier(0.28, 0.75, 0.38, 0.99),
                    // ease: cubicBezier(.35,.89,.35,.89),

                },
            ],
            // Small bounce to land precisely on the winning tile
            [
                `#spinner-tape-${seat}`,
                { x: -((172 + gap) * winningTile + 86) },
                {
                    duration: 0.3,
                    type: "spring",
                    ease: "easeInOut",
                },
            ],
        ];


        // Perform the animation sequence and then set the winning item
        animate(sequence, { duration: duration / 1000 }).then(() => {
            if (items) {
                // setWinningItem(items[winningTile]);
                if (seat === 0) dropSound.play();
                if (items[winningTile].id === -1) {
                    goldSound.play();
                    // setWinningItem(null);
                }
            }
        });
    };




  // Usage in useEffect
    useEffect(() => {
        if (!isRolling || !items) return;
        //
        // // Safely calculate the duration
        // const duration = Math.max((isRollingSecond ? 18000 : 7000) - elapsed_time, 0);
        //
        // console.log("SPINNIXDXNG", seat, isRollingSecond, duration, elapsed_time);
        //
        // // Trigger the spin
        spin(items, winning_item, false);
        // if (isollingSecond) {
        // }
        // if (isRolling && !isRollingSecond) {
        //     spin(items, winning_item, false);
        // }
        // console.log(elapsed_time, 'SPINNING')
        // console.log('SPINNING WITH ', items)
        // console.log('SPINNING WITH ELAPSED TIME', elapsed_time)
        console.log('SPINNING!')
    }, [items, isRolling]);

  // const handleXChange = useCallback(
  //   (v: number) => {
  //     // Calculate the current tile based on x and total item width (tile width + gap)
  //     const flooredX = Math.floor(-v / (172 + gap));
  //
  //     if (flooredX !== previousTileRef.current) {
  //       setCurrentTile(flooredX);
  //       previousTileRef.current = flooredX; // Update the previous tile
  //     }
  //   },
  //   [seat]
  // );

  // const roundEnd = useMemo(() => {
  //   return elapsed_time;
  // }, [elapsed_time, isRollingSecond]);

  // useEffect(() => {
  //   const unsubscribe = x.on("change", handleXChange);
  //   return () => {
  //     unsubscribe();
  //   };
  // }, [handleXChange, x]);

  // const won = useMemo(() => {
  //   if (!user) return [0];
  //   let wonacc = 0;
  //
  //   user.drops.forEach((drop, index) => {
  //     if (index - 1 < currentCrate - 1) {
  //       wonacc += drop.price;
  //     }
  //   });
  //
  //   return [wonacc.toFixed(2)];
  // }, [currentCrate, user]);

  useEffect(() => {
    if (!seat || !currentTile || currentTile === 0) return
    if (seat === 0) {
      tickSound.play().then((r) => r);
    }
    if (isRollingSecond) {
    }
    // if (currentTile === 35 && items && items[35].id === -1 && roundEnd) {
    //   goldSound.play().then((r) => r);
    // }

    if (currentTile === 35) {
    }
  }, [currentTile, seat]);

  // useEffect(() => {
  //   if (elapsed_time >= 0 && elapsed_time < 2000) {
  //     setWinningItem(null)
  //     setCurrentTile(0)
  //     // console.log('SPINNING-reset', seat, isRollingSecond, elapsed_time)
  //   }
  // }, [elapsed_time]);


  return (
      <div className={`spinner ${user && state !== "FINISHED" && "ready"}`}>
        <Avatar user={user as IBattleUser} total_won={(100).toString()}/>
        {/*<div className={"gold-spin"}>*/}
        {/*  <div></div>*/}
        {/*</div>*/}
        <div className="spinner-mask">
          <div className="spinner-selector"></div>
          <div className="spinner-selector flipped"></div>

          {user && (
              <motion.div
                  className="spinner-tape"
                  id={`spinner-tape-${seat}`}
                  style={{x}}
                  initial={{x: -((172 + gap) * winningTile + 86)}}
              >
                {items &&
                    items.map((item, index) => (
                        <div
                            key={`spinner-item-${index}`}
                            className={`
                    spinner-item
                    ${
                                currentTile === index && index > activateItems
                                && "scale-up"
                            } 
                    ${
                                winningItem && index === winningTile ? "winning-item" : ""
                            }
                  `}
                        >
                          {item.id === -1 ? index === winningTile && currentTile === index && winningItem ? (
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
                                  <motion.div
                                      initial={{opacity: 0, scale: 1, y: 70}}
                                      animate={{opacity: 1, y: 60, scale: 1}}
                                      transition={{delay: 0.1}}
                                  >
                                    <span>{winningItem.name}</span>
                                    <span className="cost gradient-primary">
                          <ChipsIcon/>
                                      {winningItem.price.toFixed(2)}
                        </span>
                                  </motion.div>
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
                  <ChipsIcon/>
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
