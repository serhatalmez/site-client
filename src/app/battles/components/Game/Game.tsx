"use client";

import React, {useCallback, useEffect, useMemo, useState} from "react";
import Image from "next/image";
import Spinner from "@/app/battles/components/Spinner/Spinner";
import { IBattleUser, ICase, ICaseSkin } from "@/features/battles/types";
import "@/app/battles/components/Game/Game.scss";
import { useAppContext } from "@/contexts/AppContext";
import seedrandom from "seedrandom";

const numberOfItems = 40;
const winningTile = 35;
const FIRST_SPIN_DURATION = 9000; // Time for the first roll
const SECOND_SPIN_DELAY = 10000; // Time delay for the second roll (10000ms after the first roll starts)
const SECOND_SPIN_DURATION = 19000; // Total duration of the round including second spin

const Game = ({
  id,
  users,
  state,
  mode,
  slots,
  currentCrate,
  joinPrice,
  useIsEnded,
  drops,
  MULTIPLIER,
  roundDuration,
  currentRound,
  useRoundElapseTime,
}: IGameProps) => {
  const { me } = useAppContext();
  const [userItems, setUserItems] = useState<{ [key: string]: ICaseSkin[] }>({});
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

  const usersWithSlots = Array.from(
    { length: slots },
    (_, index) => users[index] || { id: `empty-${index}` }
  ) as IBattleUser[];

  const useIsRolling = useMemo(() => {
    let rolling: boolean;
    console.log('round elapse time', useRoundElapseTime, roundDuration);
    if (roundDuration === 20000) {
      console.log('ROUND IS GOLDEN');
      if (useRoundElapseTime >= 10000) {
        rolling = true;
      } else  {
        rolling = false;

      }
    } else {
      if (useRoundElapseTime >= 1000) {
        rolling = true;
      } else {
        rolling = false;
      }
    }
    return rolling
  }, [currentRound, useRoundElapseTime, roundDuration]);

  // const generateItems = (seed: string, userIndex: number) => {
  //   if (useIsEnded) return [];
  //   const isGold = true
  //   const rng = seedrandom(seed);
  //   const dropIndex = usersWithSlots[userIndex].drops?.findIndex((_, index) => index === currentCrate);
  //   const items: ICaseSkin[] = [];
  //
  //   console.log('drops', drops)
  //
  //   for (let i = 0; i < numberOfItems; i++) {
  //       if (i === winningTile) {
  //           console.log(currentRound);
  //           items.push(drops[userIndex][currentRound]);
  //       } else {
  //           // items.push(goldDummyItem);
  //       }
  //   }
  //   return items;
  // };
  //
  // useEffect(() => {
  //     usersWithSlots.forEach((user, userIndex) => {
  //         const seed = `${id}-${currentCrate}-${useIsRolling}-${userIndex}`;
  //         setUserItems((prevItems) => ({
  //             ...prevItems,
  //             [user.id]: generateItems(seed, userIndex),
  //         }));
  //     });
  // }, [currentRound]);
 //
 // useEffect(() => {
 //    console.log('userItems', userItems);
 //  }, [userItems]);

    const generateItems = useMemo(() => {
        const itemsForUsers: { [key: string]: ICaseSkin[] } = {};
         const totalTickets = currentCrate.items.reduce(
                (sum, item) => sum + (item.ticketEnd - item.ticketStart),
                0
        );

        usersWithSlots.forEach((user, userIndex) => {
            const seed = `${id}-${currentCrate}-${userIndex}`;
            const rng = seedrandom(seed);
            const randomWinningNumber = rng();

            if (user.id && user.drops) {
                const dropIndex = user.drops.findIndex((_, index) => index === currentRound);

                if (dropIndex !== -1) {
                    itemsForUsers[user.id] = Array.from({ length: numberOfItems }, (_, i) => {
                        let cumulativeWeight = 0;
                        const randomNumber = i === winningTile ? randomWinningNumber : rng();

                        for (const item of currentCrate.items) {
                            cumulativeWeight += (item.ticketEnd - item.ticketStart) / totalTickets;

                            if (randomNumber <= cumulativeWeight) {
                                if (i === winningTile) {
                                    return drops[userIndex][dropIndex].price > currentCrate.price * MULTIPLIER
                                        ? goldDummyItem
                                        : drops[userIndex][dropIndex];
                                } else {
                                    return item.price > currentCrate.price * MULTIPLIER ? goldDummyItem : item;
                                }
                            }
                        }

                        return currentCrate.items[0];
                    });
                }
            }
        });

        return itemsForUsers;
    }, [currentRound])

  useEffect(() => {
      if (useIsEnded || !currentCrate || !useRoundElapseTime) return
            // const itemsForUsers: { [key: string]: ICaseSkin[] } = {};
            //  const totalTickets = currentCrate.items.reduce(
            //         (sum, item) => sum + (item.ticketEnd - item.ticketStart),
            //         0
            // );
            //
            // usersWithSlots.forEach((user, userIndex) => {
            //     const seed = `${id}-${currentCrate}-${userIndex}`;
            //     const rng = seedrandom(seed);
            //     const randomWinningNumber = rng();
            //
            //     if (user.id && user.drops) {
            //         const dropIndex = user.drops.findIndex((_, index) => index === currentRound);
            //
            //         if (dropIndex !== -1) {
            //             itemsForUsers[user.id] = Array.from({ length: numberOfItems }, (_, i) => {
            //                 let cumulativeWeight = 0;
            //                 const randomNumber = i === winningTile ? randomWinningNumber : rng();
            //
            //                 for (const item of currentCrate.items) {
            //                     cumulativeWeight += (item.ticketEnd - item.ticketStart) / totalTickets;
            //
            //                     if (randomNumber <= cumulativeWeight) {
            //                         if (i === winningTile) {
            //                             return drops[userIndex][dropIndex].price > currentCrate.price * MULTIPLIER
            //                                 ? goldDummyItem
            //                                 : drops[userIndex][dropIndex];
            //                         } else {
            //                             return item.price > currentCrate.price * MULTIPLIER ? goldDummyItem : item;
            //                         }
            //                     }
            //                 }
            //
            //                 return currentCrate.items[0];
            //             });
            //         }
            //     }
            // });
            //
            // setUserItems(itemsForUsers);

            // console.log('itemsForUsers', itemsForUsers);
      // console.log(usersWithSlots);
      // console.log(drops)
      // console.log(currentCrate)
      //
      // console.log('itemsForUsers', itemsForUsers);
      //



    // console.log('regeneratedItems', regeneratedItems);
      console.log('currentRound', currentRound);
        console.log('currentCrate', currentCrate);
        console.log('useIsEnded', useIsEnded);
        setUserItems(generateItems);
  }, [useIsRolling]);

  return (
    <div className={`battle-game mode-${slots}`}>
      { usersWithSlots.map((user, index) => (
        <React.Fragment key={`spinner-${index}-${useIsRolling}`}>
          <Spinner
            battleId={id}
            items={userItems[user.id]}
            user={user}
            state={state}
            isSelf={users[0]?.id === me?.id}
            seat={index}
            isRolling={useIsRolling}
            // currentCrate={currentCrate}
            joinPrice={joinPrice}
            useIsEnded={useIsEnded}
            elapsed_time={useRoundElapseTime}
            winning_item={
              drops[index] && useIsRolling ? drops[index][currentCrate] : undefined
            }
            winningTile={winningTile}
            numberOfItems={numberOfItems}
            // isRollingSecond={elapsed_time >= SECOND_SPIN_DELAY}
          />
        </React.Fragment>
      ))}
      <Image
        src={`/assets/img/games/battles/spinner-seperator-${
          mode === "2v2" ? 5 : slots
        }.png`}
        alt="Seperator"
        className="spinner-seperator"
        width={327}
        height={327}
      />
    </div>
  );
};

interface IGameProps {
  id: string;
  users: IBattleUser[];
  crate: ICase;
  state: string;
  mode: string;
  slots: number;
  currentCrate: ICase;
  joinPrice: number;
  useIsEnded: boolean;
  drops: ICaseSkin[];
  MULTIPLIER: number;
  useRoundElapseTime: number;
  roundDuration: number;
  currentRound: any;
}

export { Game };
