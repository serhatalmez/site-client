// "use client";

// import Image from "next/image";
// import React, { useMemo } from "react";

// import AnimatedNumber from "@/components/animated-number";
// import { LevelArea } from "@/components/level-area";
// import { useDeviceSize } from "@/features/app/hooks/useMobile";
// import type { EBattlePlayerMode } from "@/features/battles/constants";
// import { BattleStates } from "@/features/battles/constants";
// import type {
//   CaseSkinInterface,
//   DetailedBattleUserInterface,
// } from "@/features/battles/types";
// import { cn } from "@/lib/utils";
// import botToName from "@/utils/bot-to-name";
// import { XpToLevel } from "@/utils/xp-to-level";

// import { getPlayerModeColor, getPriceColor } from "../../utils/color-utils";

// interface PlayerStatsProps {
//   user: DetailedBattleUserInterface;
//   currentBattleState: BattleStates;
//   lastRoundId: number;
//   drops: CaseSkinInterface[] | null;
//   amountWon: () => number;
//   seat: number;
//   className?: string;
//   isPostGame?: boolean;
//   playerMode: EBattlePlayerMode;
// }

// const PlayerStats: React.FC<PlayerStatsProps> = ({
//   user,
//   currentBattleState,
//   lastRoundId,
//   drops,
//   amountWon,
//   seat,
//   className,
//   isPostGame,
//   playerMode,
// }) => {
//   const totalWinningsRef = React.useRef(0);

//   React.useEffect(() => {
//     if (!user || !drops) {
//       totalWinningsRef.current = 0;
//       return;
//     }

//     if (isPostGame) {
//       const amount = amountWon();
//       totalWinningsRef.current = amount;
//       return;
//     }

//     if (currentBattleState === BattleStates.PLAYING) {
//       const winnings = drops
//         .slice(0, lastRoundId)
//         .reduce((total, drop) => total + drop?.price, 0);
//       totalWinningsRef.current = winnings;
//     } else {
//       const winnings = drops.reduce((total, drop) => total + drop?.price, 0);
//       totalWinningsRef.current = winnings;
//     }
//   }, [currentBattleState, lastRoundId]);

//   const { isMobile } = useDeviceSize();

//   const [playerModeToColor, priceColor] = useMemo(() => {
//     return [
//       getPlayerModeColor(playerMode, seat),
//       getPriceColor(playerMode, seat),
//     ];
//   }, [playerMode, seat]);

//   const hasLost = false; //  = battle.state === BattleSates.FINISHED && amountWon === 0;

//   const isUserEmpty = useMemo(() => user.isEmpty === true, [user]);
//   const isBot = useMemo(() => user.isBot === true, [user]);

//   if (isUserEmpty) {
//     return (
//       <div className="flex w-full items-center rounded-md bg-dark-1 px-0 pb-0 pt-2 md:p-2">
//         <div className={cn("flex items-center relative w-full h-full ")}>
//           <div className="flex h-32 w-full flex-col items-center justify-start gap-2 rounded-md grayscale md:h-8 md:flex-row">
//             <Image
//               src={`https://cdn.csgold.bet/assets/v2/battle/bot-profile.svg`}
//               alt="Avatar"
//               className={cn("h-8 w-8 rounded border-[1px] border-light-4  ")}
//               width={32}
//               height={32}
//             />
//             <div
//               className={cn(
//                 "justify-center md:justify-start flex text-foreground overflow-hidden text-ellipsis font-small text-sm md:font-medium md:text-md w-full text-center",
//               )}
//             >
//               Waiting for player...
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="flex w-full items-center rounded-md bg-dark-1 px-0 pb-0 pt-2 md:p-2">
//       <div className={cn("flex items-center relative w-full h-full ")}>
//         <Image
//           src={
//             user.avatar ||
//             `https://cdn.csgold.bet/assets/v2/battle/bot-profile.svg`
//           }
//           alt="Avatar"
//           className={cn(
//             "size-full h-8 w-8 rounded border",
//             user && playerModeToColor,
//           )}
//           width={32}
//           height={32}
//         />

//         <LevelArea
//           level={XpToLevel(user.xp || 0)}
//           rank={isBot ? "Gladiator" : user.currentLevel.Tier}
//           role={isBot ? "BOT" : user.role}
//           useRank
//           size={isMobile ? "sm" : "default"}
//         />

//         <div
//           className={cn(
//             " flex overflow-hidden text-ellipsis font-small text-sm md:font-medium md:text-md w-full text-center text-white",
//           )}
//         >
//           {user.isBot ? botToName(user.seat) : user.username}
//         </div>

//         <div
//           className={cn(
//             "flex-shrink-0 flex items-center gap-1 bg-white/20 px-2  h-[30px] md:rounded-md rounded-b-md w-full md:w-[60px] justify-center",
//             priceColor,
//           )}
//         >
//           <img
//             src="/icons/coin.webp"
//             alt="coins"
//             className="-mr-[2px] -mt-[2px] size-3 md:size-3.5"
//           />
//           <AnimatedNumber value={totalWinningsRef.current} />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default PlayerStats;

// {
//   /* <div
//             className={cn(
//               "flex w-full grow items-center gap-2 overflow-hidden justify-center md:justify-start flex-col-reverse -mt-2 md:mt-0 md:flex-row",
//             )}
//           >
//             {!isUserEmpty && (
//               <LevelArea
//                 level={XpToLevel(user.xp || 0)}
//                 rank={isBot ? "Gladiator" : user.currentLevel.Tier}
//                 role={isBot ? "BOT" : user.role}
//                 useRank
//                 size={isMobile ? "sm" : "default"}
//               />
//             )}

//             <div
//               className={cn(
//                 "justify-center md:justify-start flex overflow-hidden text-ellipsis font-small text-sm md:font-medium md:text-md w-full text-center text-white",
//               )}
//             >
//               {username}
//             </div>
//           </div> */
// }
