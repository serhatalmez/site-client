// "use client";

// import React, { useEffect, useMemo, useRef, useState } from "react";

// import SpinItem from "@/app/battles/[id]/components/spin-item";
// import { playGoldSpinner } from "@/app/battles/[id]/components/util/play-gold-anim";
// import { ItemName } from "@/app/battles/components/item-name";
// import { generateItems } from "@/app/battles/lib/spinner";
// import AnimatedNumber from "@/components/animated-number";
// import { SOUND_KEYS } from "@/features/app/constants/sounds";
// import { useDeviceSize } from "@/features/app/hooks/useMobile";
// import type {
//   CaseBattleInterface,
//   CaseSkinInterface,
//   CaseWithSkinsInterface,
// } from "@/features/battles/types";
// import type { IServerInfo } from "@/features/site/types";
// import { soundManager } from "@/features/sound/sound-manager";
// import { cn } from "@/lib/utils";

// const CONSTANTS = {
//   ACTIVE_ITEMS: 10,
//   GAP: 24,
//   TOTAL_TICKETS: 100000,
//   NUMBER_OF_ITEMS: 50,
//   SOUND_THROTTLE: 60,
//   INITIAL_VERTICAL_POSITION: 3800,
//   MOBILE_INITIAL_VERTICAL_POSITION: 1603,
//   INITIAL_HORIZONTAL_POSITION: 3476,
//   MOBILE_INITIAL_HORIZONTAL_POSITION: 1603,
// } as const;

// interface SpinnerProps {
//   drops: CaseSkinInterface[];
//   seat?: number;
//   publicSeed?: string;
//   currentCase: CaseWithSkinsInterface | null;
//   // eslint-disable-next-line @typescript-eslint/no-explicit-any
//   serverInfo: IServerInfo;
//   orientation: string;
//   spinnerIndex: number;
//   goldToggle?: boolean;
//   fastSpin?: boolean;
// }

// const generateSeed = (
//   battleId: string,
//   crateId: string,
//   spinnerIndex: number,
//   seat: number,
// ) => `${battleId}-${crateId}-${spinnerIndex}-${seat}`;

// export default function Spinner({
//   seat,
//   drops,
//   currentCase,
//   serverInfo,
//   orientation,
//   spinnerIndex,
//   goldToggle = false,
//   fastSpin = false,
// }: SpinnerProps) {
//   const spinnerRef = useRef<HTMLDivElement>(null);
//   const spinnerHolderRef = useRef<HTMLDivElement>(null);
//   const { isMobile } = useDeviceSize();
//   const timeoutIdsRef = useRef<NodeJS.Timeout[]>([]);
//   const [isGoldenSpinRound, setIsGoldenSpinRound] = useState(false);
//   const [isInGoldenPhase, setIsInGoldenPhase] = useState(false);
//   const [generatedItems, setGeneratedItems] = useState<CaseSkinInterface[]>([]);
//   const currentItemsRef = useRef<CaseSkinInterface[]>([]);
//   const capturedValuesRef = useRef<{
//     goldToggle: boolean;
//     winningItem: CaseSkinInterface | undefined;
//     currentCase: CaseWithSkinsInterface | null;
//     isInGoldenPhase: boolean;
//   } | null>(null);
//   const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
//   const spinTimeRef = useRef<number | null>(null);

//   const displayedItem = useMemo(() => {
//     if (!currentCase || !drops || drops.length === 0) return null;
//     const winningItem = drops[spinnerIndex];
//     if (!winningItem) return null;

//     return winningItem;
//   }, [currentCase, drops, spinnerIndex]);

//   const globalOffset = isMobile
//     ? orientation === "horizontal"
//       ? CONSTANTS.MOBILE_INITIAL_HORIZONTAL_POSITION
//       : CONSTANTS.MOBILE_INITIAL_VERTICAL_POSITION
//     : orientation === "horizontal"
//       ? CONSTANTS.INITIAL_HORIZONTAL_POSITION
//       : CONSTANTS.INITIAL_VERTICAL_POSITION;

//   const isFastSpinBattleRef = useRef<boolean>(fastSpin);

//   useEffect(() => {
//     isFastSpinBattleRef.current = fastSpin;
//   }, [fastSpin]);

//   function getNormalItems({
//     spinnerIndex,
//     currentCase,
//     battle,
//     seat,
//     winningItem,
//   }: {
//     spinnerIndex: number;
//     currentCase: CaseWithSkinsInterface;
//     battle: CaseBattleInterface | undefined;
//     seat: number | undefined;
//     winningItem: CaseSkinInterface | null;
//   }) {
//     if (!currentCase || !battle) return [];

//     const seed = generateSeed(
//       battle.id || "",
//       currentCase?.id.toString(),
//       spinnerIndex,
//       seat || 0,
//     );

//     // Enable golden spin dummy item at position 40 if this will be a golden spin
//     const isGoldenSpinEnabled = goldToggle && isGoldenSpinRound;

//     return generateItems({
//       seed,
//       winningItem,
//       currentCase,
//       isGoldenSpinEnabled,
//     });
//   }

//   function generatedGoldenItems({
//     spinnerIndex,
//     currentCase,
//     battle,
//     seat,
//     winningItem,
//   }: {
//     spinnerIndex: number;
//     currentCase: CaseWithSkinsInterface;
//     battle: CaseBattleInterface;
//     seat: number;
//     winningItem: CaseSkinInterface;
//     includeDummy?: boolean;
//   }) {
//     if (!currentCase) return [];

//     const seed = generateSeed(
//       battle?.id || "",
//       currentCase?.id.toString(),
//       spinnerIndex,
//       seat || 0,
//     );

//     // For re-spin only real golden items
//     return generateGoldenItems({ seed, winningItem, currentCase });
//   }

//   useEffect(() => {
//     // This effect should NOT trigger the gold animation
//     // It only sets up the flag for whether this COULD be a golden spin
//     if (!currentCase) return;

//     const winningItem = drops[spinnerIndex];
//     const isGold =
//       winningItem && winningItem.price >= currentCase.price * 3 && goldToggle;

//     setIsGoldenSpinRound(isGold);

//     // Reset golden phase flag when new drops come in (freshy openy openy)
//     setIsInGoldenPhase(false);

//     // Clear captured values for fresh start
//     capturedValuesRef.current = null;
//   }, [currentCase, drops, goldToggle]);

//   // Reset spinner when drops resetted
//   useEffect(() => {
//     if (drops.length > 0) return;

//     if (spinnerRef.current) {
//       spinnerRef.current.style.transition = `transform 0s`;

//       if (orientation === "horizontal") {
//         spinnerRef.current.style.transform = `translate3d(${
//           isMobile
//             ? CONSTANTS.MOBILE_INITIAL_HORIZONTAL_POSITION
//             : CONSTANTS.INITIAL_HORIZONTAL_POSITION
//         }px, 0, 0)`;
//       } else {
//         spinnerRef.current.style.transform = `translate3d(0, ${
//           isMobile
//             ? CONSTANTS.MOBILE_INITIAL_VERTICAL_POSITION
//             : CONSTANTS.INITIAL_VERTICAL_POSITION
//         }px, 0)`;
//       }
//     }
//   }, [drops]);

//   useEffect(() => {
//     if (!currentCase || seat === undefined) return;
//     const winningItem = drops[spinnerIndex];

//     const items = getNormalItems({
//       spinnerIndex,
//       currentCase,
//       battle: {} as CaseBattleInterface,
//       seat,
//       winningItem,
//     });

//     // Set the correct spin time from serverInfo
//     spinTimeRef.current = isFastSpinBattleRef.current
//       ? serverInfo.caseTimings.FAST_SPIN
//       : serverInfo.caseTimings.NORMAL_SPIN;

//     setGeneratedItems(items);
//     currentItemsRef.current = items;

//     // If this is a golden spin and we just generated golden items with dummies
//     if (isGoldenSpinRound && goldToggle && items[40]?.id === -1) {
//       capturedValuesRef.current = {
//         goldToggle,
//         winningItem: drops[spinnerIndex],
//         currentCase,
//         isInGoldenPhase: false, // Always false for a fresh golden spin start
//       };

//       setTimeout(() => {
//         if (
//           window.triggerSpinnerAnimations &&
//           window.triggerSpinnerAnimations[spinnerIndex]
//         ) {
//           window.triggerSpinnerAnimations[spinnerIndex]();
//         }
//       }, 50);
//     }
//   }, [drops, spinnerIndex, goldToggle, isGoldenSpinRound]);

//   const ITEM_HEIGHT = isMobile ? 56 : 150;
//   const ITEM_GAP = 12;

//   useEffect(() => {
//     if (!window.triggerSpinnerAnimations) {
//       window.triggerSpinnerAnimations = [];
//     }

//     window.triggerSpinnerAnimations[spinnerIndex] = triggerSpinnerAnimation;

//     return () => {
//       if (window.triggerSpinnerAnimations) {
//         window.triggerSpinnerAnimations[spinnerIndex] = undefined;
//       }
//     };
//   }, [spinnerIndex, isMobile]);

//   const triggerSpinnerAnimation = () => {
//     // Check if this is a golden spin that should wait
//     const currentItems = currentItemsRef.current;
//     const itemAt40 = currentItems[40];
//     const isCurrentlyGoldDummy = itemAt40 && itemAt40.id === -1;

//     // THIS SHIT NEEDS TO BE HERE OTHER WISE BOOM
//     const usePreCapturedValues =
//       capturedValuesRef.current && isCurrentlyGoldDummy;
//     const capturedGoldToggle = usePreCapturedValues
//       ? capturedValuesRef.current!.goldToggle
//       : goldToggle;
//     const capturedWinningItem = usePreCapturedValues
//       ? capturedValuesRef.current!.winningItem
//       : drops[spinnerIndex];
//     const capturedCurrentCase = usePreCapturedValues
//       ? capturedValuesRef.current!.currentCase
//       : currentCase;
//     const capturedIsInGoldenPhase = usePreCapturedValues
//       ? capturedValuesRef.current!.isInGoldenPhase
//       : isInGoldenPhase;

//     const activeTileInfo = document.getElementById(
//       `spinner-item-info-${spinnerIndex}`,
//     );
//     const activeTileImg = document.getElementById(
//       `spinner-item-${spinnerIndex}-${seat}-${40}-img`,
//     );

//     if (activeTileInfo && activeTileImg) {
//       activeTileInfo.style.transition = "all 0ms";
//       activeTileInfo.style.opacity = "0";

//       activeTileInfo.style.marginTop = "110px";

//       activeTileImg.style.animation = "none";

//       activeTileImg.style.marginTop = "0px";

//       activeTileImg.style.filter = "brightness(1)";
//     }

//     if (spinnerRef.current) {
//       spinnerRef.current.style.transition = `transform 0s`;

//       if (orientation === "horizontal") {
//         spinnerRef.current.style.transform = `translate3d(${
//           isMobile
//             ? CONSTANTS.MOBILE_INITIAL_HORIZONTAL_POSITION
//             : CONSTANTS.INITIAL_HORIZONTAL_POSITION
//         }px, 0, 0)`;
//       } else {
//         spinnerRef.current.style.transform = `translate3d(0, ${
//           isMobile
//             ? CONSTANTS.MOBILE_INITIAL_VERTICAL_POSITION
//             : CONSTANTS.INITIAL_VERTICAL_POSITION
//         }px, 0)`;
//       }
//     }

//     let itemOffset;

//     if (isMobile) {
//       itemOffset = 11;
//     } else if (orientation === "horizontal") {
//       itemOffset = 13;
//     } else {
//       itemOffset = 11;
//     }

//     const transform =
//       (ITEM_HEIGHT + ITEM_GAP) * (CONSTANTS.NUMBER_OF_ITEMS - itemOffset) -
//       globalOffset;

//     const timeoutId = setTimeout(() => {
//       if (spinnerRef.current && spinTimeRef.current !== null) {
//         const randomPosition =
//           // +-
//           Math.random() * (ITEM_HEIGHT - ITEM_HEIGHT / 2 - 10);

//         spinnerRef.current.style.transition = `transform ${spinTimeRef.current}ms cubic-bezier(0.22, 1, 0.6, 1)`;

//         if (orientation === "horizontal") {
//           spinnerRef.current.style.transform = `translate3d(-${
//             transform + randomPosition
//           }px, 0, 0)`;
//         } else {
//           spinnerRef.current.style.transform = `translate3d(0, -${
//             transform + randomPosition
//           }px, 0)`;
//         }

//         const correctingTimeoutId = setTimeout(() => {
//           const highlightTimeoutId = setTimeout(
//             () => {
//               soundManager.play(SOUND_KEYS.BATTLE_BAG_DROP);

//               if (spinnerRef.current) {
//                 spinnerRef.current.style.transition = `transform 100ms linear`;

//                 if (orientation === "horizontal") {
//                   spinnerRef.current.style.transform = `translate3d(-${transform}px, 0, 0)`;
//                 } else {
//                   spinnerRef.current.style.transform = `translate3d(0, -${transform}px, 0)`;
//                 }

//                 if (activeTileInfo && activeTileImg) {
//                   const currentItems = currentItemsRef.current;
//                   const itemAt40 = currentItems[40];
//                   const isGoldDummy = itemAt40 && itemAt40.id === -1;

//                   if (!isGoldDummy) {
//                     activeTileInfo.style.transition = `all ${serverInfo.caseTimings.CENTER_DELAY}ms`;
//                     activeTileInfo.style.opacity = "1";
//                     activeTileInfo.style.marginTop = "100px";

//                     activeTileInfo.style.marginTop = "135px";
//                   }

//                   activeTileImg.style.marginTop = "-25px";

//                   activeTileImg.style.animation = "wiggleY 1.4s ease infinite";
//                   activeTileImg.style.transition = `all ${serverInfo.caseTimings.CENTER_DELAY}ms`;
//                   activeTileImg.style.filter = "brightness(1.2)";
//                 }
//               }

//               setTimeout(() => {
//                 const currentItems = currentItemsRef.current;
//                 const itemAt40 = currentItems[40];
//                 const isGoldDummy = itemAt40 && itemAt40.id === -1;

//                 if (
//                   isGoldDummy &&
//                   capturedGoldToggle &&
//                   capturedCurrentCase &&
//                   !capturedIsInGoldenPhase &&
//                   capturedWinningItem
//                 ) {
//                   // BRO  WAS SPINNING INFINITE BECAUSE SHIT AH
//                   setIsInGoldenPhase(true);

//                   setTimeout(() => {
//                     soundManager.play(SOUND_KEYS.GOLD_SPIN);

//                     void playGoldSpinner(
//                       document,
//                       `csg-special-spinner-item-${spinnerIndex}-${seat}-${40}-gold`,
//                     );

//                     setTimeout(() => {
//                       // NO GOLD DUMMIES
//                       const items = generatedGoldenItems({
//                         spinnerIndex,
//                         currentCase: capturedCurrentCase,
//                         battle: {} as CaseBattleInterface,
//                         seat: seat || 0,
//                         winningItem: capturedWinningItem,
//                       });

//                       spinTimeRef.current = isFastSpinBattleRef.current
//                         ? serverInfo.caseTimings.FAST_GOLDEN_SPIN
//                         : serverInfo.caseTimings.GOLDEN_SPIN;

//                       setGeneratedItems(items);
//                       currentItemsRef.current = items;

//                       setTimeout(() => {
//                         if (
//                           window.triggerSpinnerAnimations &&
//                           window.triggerSpinnerAnimations[spinnerIndex]
//                         ) {
//                           window.triggerSpinnerAnimations[spinnerIndex]();
//                         }
//                       }, 50);
//                     }, serverInfo.caseTimings.GOLDEN_ANIMATION);
//                   }, serverInfo.caseTimings.CENTER_DELAY);
//                 } else {
//                   setIsInGoldenPhase(false);
//                 }
//               }, 50);

//               timeoutIdsRef.current.push(timeoutId);
//             },
//             250, // magic number i got from laith lmao
//           );

//           timeoutIdsRef.current.push(highlightTimeoutId);
//         }, spinTimeRef.current);

//         timeoutIdsRef.current.push(correctingTimeoutId);
//       }
//     }, 100);

//     timeoutIdsRef.current.push(timeoutId);
//   };

//   const lastScaledIndexRef = useRef<number | null>(null);

//   useEffect(() => {
//     if (!spinnerHolderRef.current || !itemRefs.current.length) return;
//     const marker = document.getElementById("csg-spinner-center-marker");

//     const findClosestToCenter = () => {
//       const container = spinnerHolderRef.current;
//       if (!container || !marker) return;

//       const markerRect = marker.getBoundingClientRect();
//       const markerCenter =
//         orientation === "horizontal"
//           ? markerRect.left + markerRect.width / 2
//           : markerRect.top + markerRect.height / 2;

//       let newScaledIndex: number | null = null;

//       itemRefs.current.forEach((ref, index) => {
//         if (!ref) return;

//         const rect = ref.getBoundingClientRect();
//         const itemCenter =
//           orientation === "horizontal"
//             ? rect.left + rect.width / 2
//             : rect.top + rect.height / 2;

//         const distance = Math.abs(itemCenter - markerCenter);
//         const itemSize =
//           orientation === "horizontal" ? rect.width : rect.height;
//         const shouldScale = distance < itemSize / 2 - 5; // 10px tolerance

//         if (shouldScale) {
//           newScaledIndex = index;
//           ref.style.transform = `scale(1.03)`;
//           ref.style.transition = "all 0.3s ease";
//           ref.style.opacity = "1";
//         } else {
//           ref.style.transform = `scale(0.87)`;
//           ref.style.opacity = "0.5";
//           ref.style.transition = "all 0.3s ease";
//         }
//       });

//       if (
//         newScaledIndex !== null &&
//         newScaledIndex !== lastScaledIndexRef.current
//       ) {
//         soundManager.play(SOUND_KEYS.BATTLES_CLICK);
//         lastScaledIndexRef.current = newScaledIndex;
//       }
//     };
//     findClosestToCenter();

//     const intervalId = setInterval(() => {
//       findClosestToCenter();
//     }, 1000 / 32);

//     return () => {
//       clearInterval(intervalId);
//     };
//   }, [generatedItems, orientation]);

//   return (
//     <div
//       className={cn(
//         "relative grow-1 flex h-full w-full items-center justify-center animate-fade-in-up",
//         orientation === "horizontal" ? "flex-row" : "flex-col",
//       )}
//       ref={spinnerHolderRef}
//     >
//       <div
//         id="csg-spinner-center-marker"
//         className={cn(
//           "absolute",
//           orientation === "horizontal"
//             ? "left-1/2 w-[2px] h-full"
//             : "top-1/2 h-[2px] w-full",
//         )}
//       />
//       <div
//         id={`spinner-item-info-${spinnerIndex}`}
//         className={`absolute top-1/4 z-[999] flex size-full -translate-y-1/2 flex-col items-center justify-center gap-2 opacity-0 max-md:scale-[0.8] md:top-[30%]`}
//       >
//         {displayedItem && (
//           <>
//             <div className=" relative z-[999] mt-[-100px] flex w-auto overflow-hidden truncate  md:mt-0">
//               <ItemName
//                 spinItem
//                 name={displayedItem.name}
//                 displayWearContainer={true}
//               />
//             </div>
//             <div className="relative z-[999] flex items-center justify-center gap-1 text-sm font-bold text-gold-light-1">
//               <AnimatedNumber
//                 value={displayedItem.price}
//                 animate={false}
//                 showCoins
//               />
//             </div>
//           </>
//         )}
//       </div>
//       <div
//         className={cn(
//           "relative top-0 flex items-center size-full overflow-hidden",
//         )}
//       >
//         <div
//           className={cn(
//             "absolute flex h-full w-full",
//             orientation === "horizontal" ? "flex-row" : "flex-col",
//             "items-center justify-center gap-3 top-0",
//           )}
//           style={{
//             willChange: "transform",
//             transform: `translate3d(${orientation === "horizontal" ? `${globalOffset}px, 0` : `0, ${globalOffset}px`}, 0)`,
//           }}
//           ref={spinnerRef}
//         >
//           {generatedItems.map((item, index) => (
//             <div
//               key={index}
//               data-index={index}
//               ref={(el) => {
//                 if (el) itemRefs.current[index] = el;
//               }}
//               className={cn(
//                 "h-[56px] md:h-[150px] opacity-100 scale-[0.87] w-full",
//               )}
//             >
//               <SpinItem
//                 index={index}
//                 item={item}
//                 currentCase={currentCase}
//                 seat={seat || 0}
//                 currentRound={spinnerIndex}
//                 className={cn(
//                   orientation === "horizontal" ? "w-[56px] md:w-[150px]" : "",
//                 )}
//               />
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }
