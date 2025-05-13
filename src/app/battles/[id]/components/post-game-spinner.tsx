// /* eslint-disable no-console */
// "use client";
// import Image from "next/image";
// import { useEffect, useRef, useState } from "react";
// import seedrandom from "seedrandom";

// import { SOUND_KEYS } from "@/constants/sounds";
// import {
//   BattleTeamColors,
//   EBattlePlayerMode,
// } from "@/features/battles/constants";
// import type { DetailedBattleUserInterface } from "@/features/battles/types";
// import { soundManager } from "@/features/sound/sound-manager";
// import Arrow from "@/icons/arrow.svg";
// import { cn } from "@/lib/utils";

// interface PostGameSpinnerProps {
//   users: DetailedBattleUserInterface[];
//   winners: string[];
//   mode: EBattlePlayerMode;
//   seed: string | null | undefined;
// }

// const TILE_WIDTH = 96;
// const TILE_GAP = 4;
// const TILE_AMOUNT = 90;
// const LANDING_TILE = TILE_AMOUNT - 10;

// export default function PostGameSpinner({
//   users,
//   mode,
//   winners,
//   seed,
// }: PostGameSpinnerProps) {
//   const tieRef = useRef<HTMLDivElement>(null);
//   const [tieBreakerUsers, setTieBreakerUsers] = useState<
//     DetailedBattleUserInterface[]
//   >([]);
//   const [winningUsers, setWinningUsers] = useState<
//     DetailedBattleUserInterface[]
//   >([]);
//   const intervalId = useRef<NodeJS.Timeout>(setTimeout(() => { }, 0));

//   const hasSoundPlayedRef = useRef(false);

//   useEffect(() => {
//     if (hasSoundPlayedRef.current) return;
//     hasSoundPlayedRef.current = true;

//     // soundManager.play(SOUND_KEYS.SMALL_BASS_BOOM);
//     // soundManager.play(SOUND_KEYS.BATTLE_POSTGAME_START);

//     let interval2 = 31;

//     const updateInterval = () => {
//       intervalId.current = setInterval(() => {
//         soundManager.play(SOUND_KEYS.ROULETTE_TICK);
//         const adjustBy = interval2 >= 501 ? 0 : 17;
//         interval2 += adjustBy;

//         clearInterval(intervalId.current);
//         updateInterval();
//       }, interval2);
//     };

//     updateInterval();

//     const timeoutId = setTimeout(() => {
//       if (intervalId.current) {
//         clearInterval(intervalId.current);
//         // soundManager.play(SOUND_KEYS.BATTLE_POSTGAME_WIN);
//         // setTimeout(() => {
//         //   soundManager.play(SOUND_KEYS.WIN_HORN);
//         // }, 1500);
//       }
//     }, 6500);

//     return () => {
//       clearTimeout(timeoutId);
//       if (intervalId.current) {
//         clearInterval(intervalId.current);
//       }
//     };
//   }, []);

//   useEffect(() => {
//     if (winners.length > 0) {
//       const filteredUsers = users.filter((user) => winners.includes(user.id));

//       if (filteredUsers.length > 0) {
//         setWinningUsers(filteredUsers);
//       }
//     }
//   }, [winners, users]);

//   const generateTieBreakerUsers = ({
//     seed,
//     finalWinners,
//     users,
//   }: {
//     seed: string;
//     finalWinners: DetailedBattleUserInterface[];
//     users: DetailedBattleUserInterface[];
//   }
//   ) => {
//     const rng = seedrandom(seed);
//     const tieBreakerUsersArray: DetailedBattleUserInterface[] = [];

//     for (let i = 0; i < TILE_AMOUNT; i++) {
//       const randomIndex = Math.floor(rng() * users.length);
//       tieBreakerUsersArray.push(users[randomIndex]);
//     }

//     if (finalWinners && finalWinners.length > 0) {
//       const winningUser = finalWinners[0];
//       tieBreakerUsersArray[LANDING_TILE] = winningUser;
//     }
//     return tieBreakerUsersArray;
//   };

//   useEffect(() => {
//     if (!seed || (tieBreakerUsers.length > 0) || (winningUsers.length <= 0))
//       return;

//     const tiebreakerPlayers = generateTieBreakerUsers({ seed: seed, finalWinners: winningUsers, users: users });

//     console.log("users", tiebreakerPlayers, winningUsers, users);

//     setTieBreakerUsers(tiebreakerPlayers);
//   }, [seed, winningUsers, users, tieBreakerUsers]);

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       if (tieRef.current) {
//         tieRef.current.classList.add("fade-out");
//       }
//     }, 7800);

//     return () => clearTimeout(timer);
//   }, []);

//   const playerModeToColor = (seat: number) => {
//     if (mode === EBattlePlayerMode.TWO_V_TWO) {
//       switch (seat) {
//         case 0:
//           return BattleTeamColors[0];
//         case 1:
//           return BattleTeamColors[0];
//         case 2:
//           return BattleTeamColors[1];
//         case 3:
//           return BattleTeamColors[1];
//       }
//     } else {
//       return BattleTeamColors[seat];
//     }
//   };

//   return (
//     <>
//       <div className="absolute z-10 flex size-full items-center justify-center">
//         <div
//           className="group relative flex size-full items-center justify-center"
//           ref={tieRef}
//         >
//           <div className="absolute flex h-[300px] flex-col items-center justify-between gap-2 py-6 text-yellow-2">
//             <Arrow className="size-7 rotate-90" />
//             <div className="h-[300px] w-[160px] bg-yellow-1 opacity-50 mix-blend-plus-lighter blur-3xl transition-opacity duration-1000 group-[.fade-out]:opacity-0" />
//             <Arrow className="size-7 -rotate-90" />
//           </div>

//           <div
//             className="animate-tie absolute left-1/2 z-10 flex -translate-x-[616px] items-center gap-1"
//             ref={tieRef}
//           >
//             {tieBreakerUsers.map((user, index) =>
//               user ? (
//                 <Image
//                   src={
//                     user.avatar ||
//                     "https://cdn.csgold.bet/assets/v2/battle/bot-profile.svg"
//                   }
//                   alt="Avatar"
//                   width={48}
//                   height={48}
//                   key={`user-${index}-${user.seat}-tiebreaker`}
//                   className={cn(
//                     "size-24 rounded-md border transition-all duration-300 shadow-[0_5px_0]",
//                     // displayWinner && "opacity-50",
//                     // displayWinner &&
//                     // index === LANDING_TILE &&
//                     // "size-32 mb-8 mx-1 opacity-100",
//                     playerModeToColor(user.seat),
//                   )}
//                 />
//               ) : null,
//             )}
//           </div>
//         </div>

//         <style jsx>{`
//           @keyframes animate-tie {
//             0% {
//               transform: translateX(0);
//             }
//             5% {
//               transform: translateX(-${(TILE_WIDTH + TILE_GAP) * 11}px);
//             }
//             80% {
//               transform: translateX(
//                 -${(TILE_WIDTH + TILE_GAP) * LANDING_TILE}px
//               );
//             }
//             95%,
//             100% {
//               transform: translateX(
//                 -${(TILE_WIDTH + TILE_GAP) * LANDING_TILE + TILE_WIDTH / 2}px
//               );
//             }
//           }

//           @keyframes fade-out {
//             0% {
//               opacity: 1;
//             }
//             80% {
//               opacity: 0;
//             }
//             100% {
//               opacity: 0;
//             }
//           }

//           .animate-tie {
//             animation: animate-tie 7.5s forwards ease-out;
//             animation-delay: 0s, 7.5s;
//           }

//           .fade-out {
//             opacity: 0;
//             transition: opacity 1s ease-out;
//           }
//         `}</style>
//       </div>
//     </>
//   );
// }
