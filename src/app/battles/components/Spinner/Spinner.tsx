"use client";
import React, { useEffect, useMemo, useState } from "react";
import { IBattleUser, ICaseSkin } from "@/features/battles/types";
import "@/app/battles/components/Spinner/Spinner.scss";
import { motion, useAnimation } from "framer-motion";
import Avatar from "@/app/battles/components/Avatar/Avatar";
import Image from "next/image";
import ChipsIcon from "@/assets/icons/chips.svg";
import { commafy } from "@/utils/commafy";
import { Button } from "@/components/Button";
import { useBattleContext } from "@/contexts/BattleContext";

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
};

const activateItems = 15;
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
                                            currentCrate
                                          }) => {
  const controls = useAnimation();
  const [currentTile, setCurrentTile] = useState<number>(0);
  const [lastTile, setLastTile] = useState<number>(0);
  const [winningItem, setWinningItem] = useState<ICaseSkin | null>(null);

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

  const spin = (items: ICaseSkin[], result: any) => {
    console.log("Spinning...", result);
    controls.start({
      x: -(
          (172 + gap) * 35 +
          86 +
          Math.floor(Math.random() * (172 + gap)) -
          (86 + gap)
      ),
      transition: {
        duration: 6,
        ease: [0.17, 0.67, 0.49, 0.94],
        onUpdate: (update: number) => {
          const newTile = Math.floor(Math.abs(update) / (172 + gap));
          if (newTile !== currentTile) {
            if (currentTile > activateItems) {
              setLastTile(currentTile);
            }
            setCurrentTile(newTile);
          }
        },
        onComplete: () => {
          setCurrentTile(35);
          if (items) {
            setWinningItem(items[35]);
          }
          controls.start({
            x: -((172 + gap) * 35 + 86),
            transition: {
              duration: 0.3,
              type: "spring",
              mass: 0.5,
              onComplete: () => {
                if (items) {
                  console.log("Winning Item:", items[35]);
                }
              },
            },
          });
        },
      },
    });
  };

  useEffect(() => {
    if (items) {
      console.log("isRolling", items[35]);
    }
    if (isRolling && items) {
      spin(items, winning_item);
    } else {
      controls.start({
        x: -((172 + gap) * 35 + 86),
      });
    }
  }, [isRolling, items]);

  const won = useMemo(() => {
    if (!user) return [0];
    let wonacc = 0;
    user.drops.forEach((drop, index) => {
      if (index - 1 < currentCrate) {
        wonacc += drop.price;
      }
    });
    return [wonacc.toFixed(2)];
  }, [currentCrate, user]);

  return (
      <div className={`spinner ${user && state !== "FINISHED" && "ready"}`}>
        <Avatar user={user as IBattleUser} total_won={won} />
        <div className="spinner-mask">
          <div className="spinner-selector"></div>
          <div className="spinner-selector flipped"></div>

          {user && (
              <motion.div
                  className="spinner-tape"
                  animate={controls}
                  initial={{ x: -1806 }}
              >
                {items &&
                    isRolling &&
                    items.map((item, index) => (
                        <div
                            key={`spinner-item-${index}`}
                            className={`
                    spinner-item 
                    ${
                                currentTile === index && index > activateItems
                                    ? "scale-up"
                                    : ""
                            }
                    ${
                                lastTile === index && index > activateItems
                                    ? "scale-down"
                                    : ""
                            }
                    ${winningItem && index === 35 ? "winning-item" : ""}
                `}
                        >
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
                          {winningItem && index === 35 && (
                              <motion.div
                                  initial={{ opacity: 0, scale: 1.2, y: 70 }}
                                  animate={{ opacity: 1, y: 60, scale: 1 }}
                                  transition={{ delay: 0.1 }}
                              >
                                <span>{winningItem.name}</span>
                                <span className="cost gradient-primary">
                        <ChipsIcon />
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
                  <ChipsIcon />
                  <span>{commafy(500)}</span>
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
                user && state !== "FINISHED" ? "spinner-highlight-ready.png" : "spinner-highlight.png"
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
