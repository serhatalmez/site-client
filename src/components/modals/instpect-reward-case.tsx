// /* eslint-disable react-hooks/exhaustive-deps */
// import React, { useEffect, useMemo, useState } from "react";

// import Spinner from "@/app/battles/[id]/components/spinner";
// import ItemCard from "@/app/battles/components/item-card";
// import {
//   redeemRakeCaseForUser,
//   redeemRankCaseForUser,
// } from "@/app/rewards/api/rewards-api";
// import { Modal } from "@/components/modal";
// import type {
//   CaseSkinInterface,
//   RakeCaseResponse,
// } from "@/features/battles/types";
// import { EModalType } from "@/features/modal/types";
// import type { IRedeemRakeCase } from "@/features/reward/types";
// import { useModal } from "@/hooks/useModal";
// import { getPriceColorKey } from "@/utils/price-to-color";

// import { Button } from "../ui/button";

// const ASSETS = {
//   RAKEBACK_CASE: "https://cdn.csgold.bet/assets/v2/rewards/rakecase.png",
//   getRankCaseImage: (rank: string) =>
//     `https://cdn.csgold.bet/assets/v2/rewards/${rank.toLowerCase()}.png`,
// };

// const formatRakeItem = (
//   item: RakeCaseResponse["items"][0],
// ): CaseSkinInterface => {
//   const ticketStart = Number(item.ticketStart);
//   const ticketEnd = Number(item.ticketEnd);

//   return {
//     id: Number(item.id),
//     ticketStart,
//     ticketEnd,
//     price: Number(item.price),
//     name: String(item.name),
//     imageUrl: item.imageUrl,
//     odds: (ticketEnd - ticketStart) / 100000,
//     color: item.color,
//   };
// };

// const InspectRewardCard = () => {
//   const { closeModal, isOpen, data } = useModal(EModalType.INSPECT_REWARD_CASE);

//   const [drops, setDrops] = useState<ICaseSkin[]>([]);
//   const [isRedeeming, setIsRedeeming] = useState(false);

//   useEffect(() => {
//     if (!isOpen) {
//       setDrops([]);
//     }
//   }, [isOpen]);
//   const timeRemaining = Math.max(
//     0,
//     Math.floor(
//       (new Date(data?.response?.data?.timer).getTime() - Date.now()) / 1000,
//     ),
//   );

//   const getCaseImage = () => {
//     const rankData = data?.rank;
//     return rankData ? ASSETS.getRankCaseImage(rankData) : ASSETS.RAKEBACK_CASE;
//   };

//   const getItems = () => {
//     if (!data) return [];

//     const responseData = data?.response?.data;

//     if (responseData.items) {
//       responseData.items.forEach((item: { color: string; price: number }) => {
//         item.color =
//           getPriceColorKey(item.price, responseData.items) || "LIGHT_GRAY";
//       });
//       return responseData.items.map(formatRakeItem);
//     }

//     const rakeCase = responseData.rakeCase;
//     if (rakeCase?.items) {
//       rakeCase.items.forEach((item: { color: string; price: number }) => {
//         item.color =
//           getPriceColorKey(item.price, rakeCase.items) || "LIGHT_GRAY";
//       });
//       return rakeCase.items.map(formatRakeItem);
//     }
//     return [];
//   };

//   const formatCaseData = () => {
//     if (!data) return;

//     const items = getItems();

//     return {
//       id: data.response.data.id || 0,
//       name: data.rank || "Rakeback Case",
//       price: data.price,
//       skins: items,
//       imageUrl: getCaseImage(),
//       tags: [],
//       createdAt: new Date().toISOString(),
//       updatedAt: new Date().toISOString(),
//     };
//   };

//   // eslint-disable-next-line @typescript-eslint/no-explicit-any
//   const formatWinningItem = (item: any): ICaseSkin => {
//     const ticketStart = Number(item.ticketStart);
//     const ticketEnd = Number(item.ticketEnd);

//     return {
//       id: Number(item.id),
//       ticketStart,
//       ticketEnd,
//       price: Number(item.price),
//       name: item.name,
//       imageUrl: item.imageUrl,
//       odds: parseFloat(((ticketEnd - ticketStart) / 100000).toFixed(2)),
//       rarity: "rare",
//       color: item.color || "LIGHT_GRAY",
//     };
//   };

//   const handleRedeem = async () => {
//     if (isRedeeming) return;

//     const response = data.rank
//       ? await redeemRankCaseForUser(data.response.data.caseInfo?.id)
//       : await redeemRakeCaseForUser();

//     if (response?.data) {
//       if (response.data.data.items) {
//         setIsRedeeming(true);
//         setDrops([formatWinningItem(response.data.data.items[0])]);
//       } else {
//         setIsRedeeming(true);
//         setDrops([
//           formatWinningItem(
//             (response.data.data as unknown as IRedeemRakeCase).redeemedAmount
//               .skin,
//           ),
//         ]);
//       }
//     }

//     setTimeout(() => {
//       setIsRedeeming(false);
//     }, 11000);
//   };

//   const SpinnerMemorized = useMemo(() => {
//     if (!data) return null;

//     return (
//       <Spinner
//         type="SOLO"
//         caseData={formatCaseData()}
//         isVertical={false}
//         drops={drops}
//         seat={0}
//       />
//     );
//   }, [drops, data]);

//   return (
//     <Modal
//       isOpen={isOpen}
//       onClose={closeModal}
//       showHeader={false}
//       className={"size-full md:max-h-[850px] md:max-w-[1000px]"}
//     >
//       <div className="relative flex size-full flex-col gap-4">
//         <div className="relative flex w-full rounded bg-dark-2 p-2 shadow-dark-2-box">
//           <div className="absolute flex size-full flex-col items-center justify-between overflow-visible pb-5 pt-2">
//             <div
//               className="size-4 rounded-md bg-white drop-shadow-lg"
//               style={{
//                 clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)",
//                 transform: "rotate(180deg)",
//               }}
//             ></div>
//             <div
//               className="size-4 rounded-md bg-white drop-shadow-lg"
//               style={{
//                 clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)",
//                 transform: "rotate(0deg)",
//               }}
//             ></div>
//           </div>
//           {SpinnerMemorized}
//         </div>
//         {!data?.inspecting && (
//           <Button disabled={timeRemaining > 0} onClick={() => handleRedeem()}>
//             {timeRemaining > 0
//               ? `${Math.floor(timeRemaining / 3600)}h ${Math.floor((timeRemaining % 3600) / 60)}m ${timeRemaining % 60}s`
//               : data?.rank
//                 ? "Redeem"
//                 : "Redeem"}
//           </Button>
//         )}
//         <span className="z-10 mt-4 block shrink-0 text-center text-sm text-foreground">
//           You have a chance at unboxing one of the items listed below
//         </span>
//         <div className="hide-scrollbar z-10 grid h-72 grid-cols-2 gap-2 overflow-auto px-2 pb-4 sm:grid-cols-3">
//           {getItems()?.map((item: ICaseSkin, index: number) => (
//             <ItemCard key={index} item={item} color={item.color} />
//           ))}
//         </div>
//       </div>
//     </Modal>
//   );
// };

// export { InspectRewardCard };
