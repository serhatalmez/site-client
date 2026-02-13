// "use client";

// import { defineMessage, t } from "@lingui/core/macro";
// import { Trans as TransMacro } from "@lingui/react/macro";
// import { useQuery } from "@tanstack/react-query";
// import { Key } from "lucide-react";
// import Image from "next/image";
// import { usePathname, useRouter } from "next/navigation";
// import React, { useEffect, useMemo } from "react";
// import { useShallow } from "zustand/react/shallow";

// // import { fetchInfoUser } from "@/app/rewards/api/rewards-api";
// import {
//   getGames,
//   getMore,
//   getSidebarEvents,
// } from "@/features/app/constants/sidebar-dynamic";
// import { useDeviceSize } from "@/features/app/hooks/useMobile";
// import { useAppStore } from "@/features/app/store";
// import { LIVE_QUERY_KEYS } from "@/features/landing/constants";
// import { getEvents } from "@/features/landing/domain";
// import { EModalType } from "@/features/modal/types";
// import {
//   CASE_TYPE_LABELS,
//   CASE_TYPES,
//   RAKEBACK_IMAGES,
//   REWARDS_QUERY_KEYS,
// } from "@/features/rewards/constants";
// import { useModal } from "@/hooks/useModal";
// import GiftIcon from "@/icons/gift_filled.svg";
// import SidebarIcon from "@/icons/sidebar.svg";
// import Spin from "@/icons/spin.svg";
// import Sports from "@/icons/sports.svg";
// import { cn } from "@/lib/utils";
// import {
//   transformDepositCaseForModal,
//   transformRakeCaseForModal,
// } from "@/utils/rewards-data-transform";

// import { Loader } from "../loader";
// import { Button } from "../ui/button";
// import { Sidebar, SidebarContent } from "../ui/sidebar";
// import EventCardNew from "./event-card-new";
// import { SidebarMenuSectionThemeB } from "./sidebar-menu-section-themeb";

// export function AppSidebarThemeB() {
//   const { data: events } = useQuery({
//     queryKey: [LIVE_QUERY_KEYS.EVENTS],
//     queryFn: getEvents,
//   });

//   const { me, sidebarStates } = useAppStore(
//     useShallow((state) => ({
//       me: state.me,
//       sidebarStates: state.sidebarStates,
//     })),
//   );
//   const router = useRouter();
//   const pathname = usePathname();

//   const inspectRewardCaseModal = useModal(EModalType.INSPECT_REWARD_CASE);

//   // Get dynamic sidebar configuration
//   const Games = useMemo(() => getGames(), []);
//   const More = useMemo(() => getMore(), []);
//   const sidebarEventsConfig = useMemo(() => getSidebarEvents(), []);

//   // const { data: rewardsResponse, isLoading } = useQuery({
//   //   queryKey: [REWARDS_QUERY_KEYS.REWARDS_INFO],
//   //   queryFn: fetchInfoUser,
//   //   enabled: !!me,
//   //   staleTime: 1000 * 60 * 2,
//   //   refetchOnWindowFocus: true,
//   // });

//   const { isDesktop } = useDeviceSize();

//   const open = useMemo(() => sidebarStates.main, [sidebarStates.main]);

//   function toggleSidebar(bool?: boolean) {
//     useAppStore.setState((state) => ({
//       sidebarStates: {
//         ...state.sidebarStates,
//         main: bool !== undefined ? bool : !state.sidebarStates.main,
//       },
//     }));
//   }

//   useEffect(() => {
//     toggleSidebar(isDesktop);
//   }, [isDesktop]);

//   // const rakeCases = CASE_TYPES.filter(
//   //   (type) => rewardsResponse?.data?.rakeCases[type],
//   // );

//   // const depositCasesWithKeys =
//   //   rewardsResponse?.data?.depositCases?.filter(
//   //     (depositCase) => (depositCase.keysAmount ?? 0) > 0,
//   //   ) || [];

//   return (
//     <div
//       style={
//         {
//           "--sidebar-width": "273px",
//         } as React.CSSProperties
//       }
//     >
//       <Sidebar
//         className="overflow-hidden bg-dark-3 !shadow-sidebarbox"
//         collapsible="icon"
//         open={open}
//         setOpen={(toggle) => toggleSidebar(toggle)}
//         side="left"
//       >
//         <div
//           className={cn(
//             "flex h-[64px] flex-row items-center justify-end gap-3 px-6 w-full group-data-[collapsible=icon]:!px-2 transition-all duration-200",
//             "group-data-[collapsible=icon]:flex-col group-data-[collapsible=icon]:h-auto group-data-[collapsible=icon]:gap-0",
//           )}
//         >
//           <div className="flex h-[64px] gap-3 w-full items-center px-3 group-data-[collapsible=icon]:order-1">
//             <Button variant="link" size="icon" onClick={() => toggleSidebar()}>
//               <SidebarIcon className="!size-5" />
//             </Button>
//             <span className="text-sm text-light-2 group-data-[collapsible=icon]:hidden">
//               Menu
//             </span>
//           </div>
//         </div>
//         <SidebarContent className="px-6 transition-all duration-200 group-data-[collapsible=icon]:!px-2">
//           <div
//             className={cn(
//               "hide-scrollbar overflow-y-auto overflow-x-hidden flex flex-col gap-4 pb-4",
//             )}
//           >
//             <SidebarMenuSectionThemeB items={Games} />

//             {sidebarEventsConfig.raffle && (
//               <EventCardNew
//                 route={sidebarEventsConfig.raffle.raffleRoute}
//                 icon={sidebarEventsConfig.raffle.raffleIcon}
//                 background={sidebarEventsConfig.raffle.raffleBackground}
//                 enterButtonVariant="red"
//                 size={open ? "default" : "icon"}
//               />
//             )}

//             <SidebarMenuSectionThemeB
//               title={defineMessage({
//                 id: "sidebar.section.platform",
//                 message: "Platform",
//               })}
//               items={More}
//             />
//           </div>
//         </SidebarContent>
//       </Sidebar>
//     </div>
//   );
// }
