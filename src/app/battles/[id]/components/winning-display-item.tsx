// /* eslint-disable @next/next/no-img-element */

// import AnimatedNumber from "@/components/animated-number";
// import type {
//   CaseSkinInterface,
//   CaseWithSkinsInterface,
// } from "@/features/battles/types";

// import { ItemName } from "../../components/item-name";

// function WinningItemDisplay({
//   item,
//   seat,
//   // currentCase,
// }: {
//   item: CaseSkinInterface;
//   seat: number;
//   currentCase: CaseWithSkinsInterface;
// }) {
//   return (
//     <div
//       id={`winning-item-${seat}`}
//       className="absolute top-0 z-40 flex h-24 w-full flex-col justify-start font-bold text-white opacity-0 max-md:text-xs"
//     // initial={{ y: 0, opacity: 0 }}
//     // animate={{ y: 60, opacity: 1 }}
//     >
//       <span className="mt-2 w-auto overflow-hidden truncate max-md:mt-0 ">
//         <ItemName
//           spinItem
//           name={item.name}
//           displayWearContainer={true}
//         // color={getPriceColorKey(item.price, currentCase.skins)}
//         />
//       </span>
//       <span className="flex items-center justify-center gap-1 text-sm font-bold text-gold-light-1">
//         {/* <Coin className="size-3.5 max-md:size-3" /> */}
//         <img src="/icons/coin.webp" alt="coin" className="size-3 md:size-3.5" />

//         <AnimatedNumber value={item.price} />
//       </span>
//     </div>
//   );
// }

// export default WinningItemDisplay;
