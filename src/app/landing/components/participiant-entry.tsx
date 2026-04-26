// import DisplayUser from "@/components/display-user";
// import {
//   Tooltip,
//   TooltipContent,
//   TooltipProvider,
//   TooltipTrigger,
// } from "@/components/ui/tooltip";
// import type { IParticipant } from "@/features/leaderboard/types";

// import Coin from "@/icons/coin.svg";

// interface ParticipantEntryProps {
//   index: number;
//   item: IParticipant;
//   prize: number;
// }
// const ParticipantEntry = ({ index, item, prize }: ParticipantEntryProps) => {
//   const formatedRank = () => {
//     const rank = index + 1;
//     if (rank === 1) return `${rank}st`;
//     if (rank === 2) return `${rank}nd`;
//     if (rank === 3) return `${rank}rd`;
//     return `${rank}th`;
//   };

//   const totalWager = Number(item.totalAmount);

//   return (
//     <tr className="z-10 flex w-full justify-between gap-3 rounded-md border border-white/5 bg-dark-1 p-6 transition-transform duration-200 ease-out max-md:flex-col lg:[&_div]:self-center">
//       <td className="flex max-w-36 shrink-0 items-center justify-start lg:max-w-full">
//         <DisplayUser
//           user={{
//             username: item.user.username,
//             avatar: item.user.avatar,
//             currentLevel: item.user.currentLevel,
//           }}
//           avatarSize={24}
//         />
//       </td>

//       <td className="relative flex items-center justify-end rounded-lg">
//         <div className="flex items-center gap-2">
//           <Coin className="size-4" />
//           <div className="flex items-center justify-end gap-1">
//             <span className="text-sm font-medium uppercase leading-tight text-primary">
//               {totalWager >= 1_000_000
//                 ? (totalWager / 1_000_000).toFixed(2) + "M"
//                 : totalWager >= 1_000
//                   ? (totalWager / 1_000).toFixed(2) + "K"
//                   : Number(totalWager).toFixed(2)}
//             </span>
//           </div>
//         </div>
//       </td>

//       <td className="flex w-full flex-wrap justify-end gap-6">
//         {/* Prize Section */}

//         <TooltipProvider delayDuration={0}>
//           <Tooltip>
//             <TooltipTrigger>
//               <div className="text-bold flex items-center justify-end gap-2 px-2 py-1 text-right text-sm font-semibold text-primary">
//                 <Coin className="size-3.5" />
//                 <span>
//                   {prize >= 1_000_000
//                     ? (prize / 1_000_000).toFixed(2) + "M"
//                     : prize >= 1_000
//                       ? (prize / 1_000).toFixed(2) + "K"
//                       : prize.toFixed(2)}
//                 </span>
//               </div>
//             </TooltipTrigger>
//             <TooltipContent>Prize</TooltipContent>
//           </Tooltip>
//         </TooltipProvider>
//       </td>

//       <td className="text-right text-sm font-semibold text-light-1">
//         {formatedRank()}
//       </td>
//     </tr>
//   );
// };

// export default ParticipantEntry;
