// "use client";

// import { motion, useAnimation } from "motion/react";
// import React, {
//   useCallback,
//   useEffect,
//   useMemo,
//   useRef,
//   useState,
// } from "react";
// import { useShallow } from "zustand/react/shallow";

// import { ItemName } from "@/app/battles/components/item-name";
// import {
//   generateIdleItems,
//   generateItems,
//   GOLD_DUMMY_ITEM,
//   SPINNER_CONSTANTS,
// } from "@/app/battles/lib/spinner";
// import type { SpinItemRefHandle } from "@/components/spin-item";
// import SpinItem from "@/components/spin-item";
// import { SOUND_KEYS } from "@/features/app/constants/sounds";
// import { useDeviceSize } from "@/features/app/hooks/useMobile";
// import { useAppStore } from "@/features/app/store";
// import type {
//   CaseSkinInterface,
//   CaseWithSkinsInterface,
// } from "@/features/battles/types";
// import { soundManager } from "@/features/sound/sound-manager";
// import { useDebug } from "@/hooks/useDebug";
// import Coin from "@/icons/coin.svg";
// import { cn } from "@/lib/utils";
// import { commafy } from "@/utils/commafy";

// import DebugContainer from "./debug-container";

// // Animation states
// type AnimationState = "none" | "idle" | "running" | "correcting";

// // Unified spinner props interface
// interface GameSpinnerProps {
//   drop: CaseSkinInterface | null;
//   crate: CaseWithSkinsInterface;
//   seat?: number;
//   orientation?: "horizontal" | "vertical";
//   isGoldenSpin?: boolean;
//   isFastSpin?: boolean;
//   gameMode: "battle" | "case";
//   onFinish?: () => void;
//   round: number;
//   waitForOtherGold?: boolean;
// }

// const GameSpinner = React.memo(function GameSpinner({
//   drop,
//   seat = 0,
//   round,
//   crate,
//   orientation = "vertical",
//   isGoldenSpin = false,
//   isFastSpin = false,
//   onFinish,
//   gameMode,
//   waitForOtherGold = false,
// }: GameSpinnerProps) {
//   const { isMobile } = useDeviceSize();
//   const { log } = useDebug(`SPINNER-${seat}`);
//   const { serverInfo } = useAppStore(
//     useShallow((state) => ({
//       serverInfo: state.serverInfo,
//     })),
//   );
//   const spinnerContainer = useRef<HTMLDivElement>(null);
//   const itemRefs = useRef<(SpinItemRefHandle | null)[]>([]);
//   const intersectionObserver = useRef<IntersectionObserver | null>(null);

//   // Stable ref setter callback to prevent recreation on every render
//   const setItemRef = useCallback(
//     (index: number) => (el: SpinItemRefHandle | null) => {
//       itemRefs.current[index] = el;
//     },
//     [],
//   );

//   // Animation state - using ref to prevent unnecessary re-renders
//   const animationStateRef = useRef<AnimationState>("none");
//   const currentCenterIndexRef = useRef<number>(
//     SPINNER_CONSTANTS.IDLE_START_INDEX,
//   );
//   const [items, setItems] = useState<CaseSkinInterface[]>([]);
//   const [winningItem, setWinningItem] = useState<CaseSkinInterface | null>(
//     null,
//   );
//   const [winDisplay, setWinDisplay] = useState(false);
//   // Refs for internal state management
//   const isGoldenSpinActiveRef = useRef(false);
//   const [debugForceGoldenSpin, setDebugForceGoldenSpin] = useState(false);
//   const currentPositionRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
//   const startRunningAnimationRef = useRef<(() => void) | null>(null);
//   const isInitialRenderRef = useRef(true);

//   const controls = useAnimation();
//   const displayItemControls = useAnimation();
//   const vignetteControls = useAnimation();

//   const goldenSpinEnabled = useMemo(
//     () => isGoldenSpin || debugForceGoldenSpin,
//     [isGoldenSpin, debugForceGoldenSpin],
//   );

//   // Fast spin timing adjustments
//   const spinTimings = useMemo(
//     () => ({
//       idleDuration: (serverInfo?.caseTimings?.IDLE_DURATION as number) / 1000,
//       runningDuration: (() => {
//         const serverMs = isFastSpin
//           ? serverInfo?.caseTimings?.FAST_SPIN
//           : serverInfo?.caseTimings?.NORMAL_SPIN;
//         // server provides ms; we need seconds for framer-motion
//         return (serverMs as number) / 1000;
//       })(),
//       correctionDuration: isFastSpin
//         ? SPINNER_CONSTANTS.FAST_CORRECTION_DURATION
//         : SPINNER_CONSTANTS.CORRECTION_DURATION,
//       displayDuration: isFastSpin
//         ? (serverInfo?.caseTimings?.FAST_DELAY as number)
//         : (serverInfo?.caseTimings?.NORMAL_DELAY as number),
//       goldenAnimationDuration: serverInfo?.caseTimings
//         ?.GOLDEN_ANIMATION as number,
//     }),
//     [isFastSpin],
//   );

//   const itemSize = useMemo(
//     () =>
//       isMobile
//         ? SPINNER_CONSTANTS.ITEM_SIZE_MOBILE
//         : SPINNER_CONSTANTS.ITEM_SIZE_DESKTOP,
//     [isMobile],
//   );

//   const gap = SPINNER_CONSTANTS.GAP;

//   // Helper function to check if item should be shown as gold
//   const shouldShowAsGold = useCallback(
//     (item: CaseSkinInterface): boolean => {
//       if (debugForceGoldenSpin) return true;
//       if (!crate?.price) return false;
//       return isGoldenSpin && item.price >= crate.price * 3;
//     },
//     [isGoldenSpin, crate?.price, debugForceGoldenSpin],
//   );

//   // Generic animation function for switching items with smooth transitions
//   const animateItemSwitch = useCallback(
//     async (
//       generateNewItems: () => CaseSkinInterface[],
//       onItemsGenerated?: (newItems: CaseSkinInterface[]) => void,
//       preservePosition: boolean = false,
//     ): Promise<CaseSkinInterface[]> => {
//       if (!spinnerContainer.current) return [];

//       const containerCenter =
//         orientation === "vertical"
//           ? spinnerContainer.current.offsetHeight / 2
//           : spinnerContainer.current.offsetWidth / 2;

//       // Store current position before switching
//       const currentTransform = preservePosition
//         ? currentPositionRef.current
//         : null;

//       // Fade out current items
//       await controls.start({
//         opacity: [1, 0],
//         filter: ["blur(0px) brightness(1)", "blur(1px) brightness(1.5)"],
//         transition: {
//           duration: 0.25,
//         },
//       });

//       // Generate new items
//       const newItems = generateNewItems();

//       // Apply any post-generation modifications
//       onItemsGenerated?.(newItems);

//       // Update items state
//       setItems(newItems);

//       // Reset position to 6th item (IDLE_START_INDEX) or restore previous position
//       if (currentTransform) {
//         controls.set(currentTransform);
//       } else {
//         // Reset to 6th item position
//         const idleStartItemPos =
//           SPINNER_CONSTANTS.IDLE_START_INDEX * (itemSize + gap) + itemSize / 2;
//         const idleStartPos = idleStartItemPos - containerCenter;

//         const resetY = orientation === "vertical" ? -idleStartPos : 0;
//         const resetX = orientation === "horizontal" ? -idleStartPos : 0;

//         currentPositionRef.current = { x: resetX, y: resetY };
//         controls.set({
//           y: resetY,
//           x: resetX,
//         });
//       }

//       // Fade in new items
//       await controls.start({
//         opacity: [0, 1],
//         filter: ["blur(1px) brightness(1.5)", "blur(0px) brightness(1)"],
//         transition: {
//           duration: 0.25,
//         },
//       });

//       return newItems;
//     },
//     [controls, orientation, itemSize, gap],
//   );

//   // Check if current winning item is eligible for golden spin
//   const isCurrentItemGolden = useMemo(() => {
//     return winningItem ? shouldShowAsGold(winningItem) : false;
//   }, [winningItem, shouldShowAsGold]);

//   // Debug information is now available through the DebugContainer component

//   // Generate initial items
//   useEffect(() => {
//     if (!crate) return;
//     // Stable base seed per game/seat/crate to avoid unintended reorders between phases
//     const itemSeed = `${gameMode}-${crate.id}-${round}-${seat}`;
//     const generatedItems = generateItems({
//       seed: itemSeed,
//       crate,
//       isGoldenRound: false,
//       isGoldenActive: isGoldenSpin || debugForceGoldenSpin,
//     });
//     setItems(generatedItems);
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [crate, gameMode, seat]);

//   // Regenerate items when golden spin debug toggle changes (only when not spinning)
//   useEffect(() => {
//     // Skip initial render
//     if (isInitialRenderRef.current) {
//       isInitialRenderRef.current = false;
//       return;
//     }

//     if (
//       !crate ||
//       animationStateRef.current === "running" ||
//       animationStateRef.current === "correcting"
//     )
//       return;

//     log(
//       `Golden spin toggled: ${debugForceGoldenSpin ? "ON" : "OFF"} - Regenerating items`,
//     );

//     animateItemSwitch(() => {
//       const itemSeed = `${gameMode}-${crate.id}-${round}-${seat}`;
//       return generateItems({
//         seed: itemSeed,
//         crate,
//         isGoldenRound: false,
//         isGoldenActive: goldenSpinEnabled,
//       });
//     });
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [goldenSpinEnabled]);

//   // Setup intersection observer to detect center item
//   useEffect(() => {
//     if (!spinnerContainer.current || items.length === 0) return;

//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             const index = parseInt(
//               entry.target.getAttribute("data-index") || "0",
//             );
//             if (index === currentCenterIndexRef.current) return;

//             currentCenterIndexRef.current = index;

//             if (animationStateRef.current !== "idle") {
//               soundManager.play(SOUND_KEYS.BATTLES_CLICK);
//               itemRefs.current[index]?.setActive(true);
//             }
//           } else {
//             itemRefs.current[currentCenterIndexRef.current]?.setActive(false);
//           }
//         });
//       },
//       {
//         root: spinnerContainer.current,
//         rootMargin:
//           orientation === "horizontal"
//             ? "0px -45% 0px -45%"
//             : "-45% 0px -45% 0px",
//         threshold: orientation === "horizontal" ? 0.1 : 0.2,
//       },
//     );

//     intersectionObserver.current = observer;

//     // Observe all items
//     itemRefs.current.forEach((item) => {
//       if (item?.divRef.current) observer.observe(item.divRef.current);
//     });

//     return () => {
//       observer.disconnect();
//     };
//   }, [items, orientation, itemSize]);

//   // Calculate random offset within the specified range (±45% of item size)
//   const calculateRandomOffset = useCallback(() => {
//     const maxOffset = itemSize * 0.45;
//     return (Math.random() * 2 - 1) * maxOffset; // uniform in [-maxOffset, +maxOffset]
//   }, [itemSize]);

//   const startIdleAnimation = useCallback(
//     (fromPosition?: number) => {
//       if (!spinnerContainer.current) return;

//       // Clear any active highlights when entering idle
//       itemRefs.current.forEach((ref) => ref?.setActive(false));

//       const containerCenter =
//         orientation === "vertical"
//           ? spinnerContainer.current.offsetHeight / 2
//           : spinnerContainer.current.offsetWidth / 2;

//       const idleStartItemPos =
//         SPINNER_CONSTANTS.IDLE_START_INDEX * (itemSize + gap) + itemSize / 2;
//       const idleEndItemPos =
//         SPINNER_CONSTANTS.IDLE_END_INDEX * (itemSize + gap) + itemSize / 2;

//       const idleStartPos = idleStartItemPos - containerCenter;
//       const idleEndPos = idleEndItemPos - containerCenter;

//       let startPosition = idleStartPos;
//       let duration = spinTimings.idleDuration;

//       if (fromPosition !== undefined) {
//         // Calculate seamless continuation from given position
//         const idleCycleLength = idleEndPos - idleStartPos;

//         const normalizedPos =
//           (((fromPosition - idleStartPos) % idleCycleLength) +
//             idleCycleLength) %
//           idleCycleLength;
//         startPosition = idleStartPos + normalizedPos;

//         duration =
//           spinTimings.idleDuration *
//           ((idleEndPos - startPosition) / idleCycleLength);
//       } else {
//         // Set initial position for fresh start
//         controls.set({
//           y: orientation === "vertical" ? -startPosition : 0,
//           x: orientation === "horizontal" ? -startPosition : 0,
//         });
//       }

//       // Start the infinite animation
//       const targetY = orientation === "vertical" ? -idleEndPos : 0;
//       const targetX = orientation === "horizontal" ? -idleEndPos : 0;

//       currentPositionRef.current = { x: targetX, y: targetY };

//       controls.start({
//         y: targetY,
//         x: targetX,
//         transition: {
//           duration,
//           ease: "linear",
//           repeat: Infinity,
//         },
//       });
//     },
//     [controls, itemSize, gap, orientation],
//   );

//   const startCorrectionAnimation = useCallback(
//     (winningIndex: number, oldItems: CaseSkinInterface[]) => {
//       if (!spinnerContainer.current) return;

//       const containerCenter =
//         orientation === "vertical"
//           ? spinnerContainer.current.offsetHeight / 2
//           : spinnerContainer.current.offsetWidth / 2;

//       // Correct to center of winning item
//       const itemPosition = winningIndex * (itemSize + gap) + itemSize / 2;
//       const exactPosition = itemPosition - containerCenter;

//       controls.start({
//         y: orientation === "vertical" ? -exactPosition : 0,
//         x: orientation === "horizontal" ? -exactPosition : 0,
//         transition: {
//           type: "spring",
//           stiffness: 350, // Lower = softer (try 150-300)
//           damping: 20, // Higher = less bouncy (try 15-30)
//           mass: 1, // Higher = slower, more momentum
//           delay: 0.1,
//         },
//       });

//       // Trigger reveal at a fixed time from correction start to keep sync across spinners
//       const extraWaitForOtherGold =
//         waitForOtherGold &&
//         !isCurrentItemGolden &&
//         !isGoldenSpinActiveRef.current
//           ? spinTimings.correctionDuration * 1000 +
//             spinTimings.displayDuration +
//             spinTimings.goldenAnimationDuration +
//             spinTimings.runningDuration +
//             (isFastSpin ? 416 : 2450)
//           : 0;

//       setTimeout(
//         () => {
//           log(
//             `Displaying winning item: finalReveal=${!isCurrentItemGolden || isGoldenSpinActiveRef.current ? "true" : "false"}, goldenIndicative=${isGoldenSpin && isCurrentItemGolden ? "true" : "false"}`,
//           );
//           // Play bag drop only on final reveal:
//           // - Always for normal spins
//           // - For golden spins, only on the second (final) spin
//           const isFinalReveal =
//             !isCurrentItemGolden || isGoldenSpinActiveRef.current;

//           if (isFinalReveal) {
//             soundManager.play(SOUND_KEYS.BATTLE_BAG_DROP);
//             setWinDisplay(true);
//           }

//           itemRefs.current[winningIndex]?.setWinning(true);
//           displayItemControls.start({
//             opacity: 1,
//             y: 0,
//             transition: { duration: 0.3, ease: "easeOut" },
//           });
//           // Intensify vignette during reveal
//           vignetteControls.start({
//             opacity: 1,
//             transition: { duration: 0.25, ease: "easeOut" },
//           });
//         },
//         spinTimings.correctionDuration * 1000 + 150,
//       );
//       // Regenerate items with winning item pattern at idle start position
//       const newItems = generateIdleItems({
//         oldItems,
//         winningIndex: winningIndex,
//       });

//       setTimeout(
//         () => {
//           if (!crate) return;

//           log("Displaying winning item");

//           itemRefs.current[winningIndex]?.setWinning(false);
//           displayItemControls.start({
//             opacity: 0,
//             y: 20,
//             transition: { duration: 0.3, ease: "easeOut" },
//           });
//           vignetteControls.start({
//             opacity: 0,
//             transition: { duration: 0.25, ease: "easeIn" },
//           });

//           setTimeout(() => {
//             setItems(newItems);

//             // Check if this is a golden spin and we need a second spin
//             if (isCurrentItemGolden && !isGoldenSpinActiveRef.current) {
//               log("Starting golden spin - switching to golden items");
//               isGoldenSpinActiveRef.current = true;

//               // Hide display items and switch to golden items
//               itemRefs.current[winningIndex]?.setWinning(false);
//               displayItemControls.start({
//                 opacity: 0,
//                 y: 20,
//                 transition: { duration: 0.3, ease: "easeOut" },
//               });
//               vignetteControls.start({
//                 opacity: 0,
//                 transition: { duration: 0.25, ease: "easeIn" },
//               });

//               // Generate golden items and start second spin
//               animateItemSwitch(() => {
//                 const goldenItemSeed = `${gameMode}-${crate.id}-${round}-${seat}-golden`;
//                 return generateItems({
//                   seed: goldenItemSeed,
//                   crate,
//                   isGoldenRound: true,
//                   isGoldenActive: isGoldenSpin || debugForceGoldenSpin,
//                 });
//               }).then(() => {
//                 // After golden items are loaded, immediately start the second spin
//                 currentCenterIndexRef.current =
//                   SPINNER_CONSTANTS.IDLE_START_INDEX;
//                 animationStateRef.current = "running";

//                 // Start the second spin immediately
//                 if (startRunningAnimationRef.current) {
//                   startRunningAnimationRef.current();
//                 }
//               });
//             } else if (isGoldenSpinActiveRef.current) {
//               // Golden spin just ended - return to normal items
//               log("Golden spin ended - returning to normal items");

//               animateItemSwitch(() => {
//                 const normalItemSeed = `${gameMode}-${crate.id}-${round}-${seat}`;
//                 return generateItems({
//                   seed: normalItemSeed,
//                   crate,
//                   isGoldenRound: false,
//                   isGoldenActive: isGoldenSpin || debugForceGoldenSpin,
//                 });
//               }).then(() => {
//                 setWinningItem(null);
//                 isGoldenSpinActiveRef.current = false;
//                 log("Spin finished - golden completion");
//                 onFinish?.();
//                 animationStateRef.current = "idle";

//                 startIdleAnimation();
//               });
//             } else {
//               // Normal completion
//               setWinningItem(null);
//               isGoldenSpinActiveRef.current = false;
//               log("Spin finished - normal completion");
//               onFinish?.();
//               animationStateRef.current = "idle";
//               startIdleAnimation();
//             }
//           });
//         },
//         spinTimings.correctionDuration * 1000 +
//           spinTimings.displayDuration +
//           extraWaitForOtherGold +
//           450,
//       );
//     },
//     [
//       orientation,
//       itemSize,
//       gap,
//       controls,
//       spinTimings.correctionDuration,
//       spinTimings.runningDuration,
//       spinTimings.displayDuration,
//       displayItemControls,
//       vignetteControls,
//       crate,
//       log,
//       isCurrentItemGolden,
//       goldenSpinEnabled,
//       animateItemSwitch,
//       gameMode,
//       round,
//       seat,
//       isGoldenSpin,
//       debugForceGoldenSpin,
//       onFinish,
//       startIdleAnimation,
//       waitForOtherGold,
//     ],
//   );
//   useEffect(() => {
//     if (drop) {
//       setWinningItem(drop);
//       setWinDisplay(false); // Add this line to reset display for new drops
//       isGoldenSpinActiveRef.current = false;
//       log(
//         `New winning drop received: name="${drop.name}", price=${drop.price}, goldenEligible=${shouldShowAsGold(drop) ? "true" : "false"}`,
//       );
//     }
//   }, [drop, log, shouldShowAsGold]);

//   const startRunningAnimation = useCallback(() => {
//     if (!winningItem || !spinnerContainer.current) return;

//     const containerCenter =
//       orientation === "vertical"
//         ? spinnerContainer.current.offsetHeight / 2
//         : spinnerContainer.current.offsetWidth / 2;

//     // Use current center index + RUN_AHEAD_ITEMS for winning index (dynamic positioning)
//     const winningIndex =
//       (currentCenterIndexRef.current + 20) % SPINNER_CONSTANTS.NUMBER_OF_ITEMS;

//     log(
//       `Start spinning: targetIndex=${winningIndex}, item="${winningItem.name}", duration=${spinTimings.runningDuration}s`,
//     );

//     // Prepare items for spinning - golden dummy for first golden spin, actual item otherwise
//     const newItems = [...items];
//     newItems[winningIndex] =
//       isCurrentItemGolden && !isGoldenSpinActiveRef.current
//         ? GOLD_DUMMY_ITEM
//         : winningItem;

//     setItems(newItems);

//     // Calculate target position and start spinning animation
//     const randomOffset = calculateRandomOffset();
//     const itemPosition =
//       winningIndex * (itemSize + gap) + itemSize / 2 + randomOffset;
//     const targetPosition = itemPosition - containerCenter;

//     // Start the spinning animation
//     const finalY = orientation === "vertical" ? -targetPosition : 0;
//     const finalX = orientation === "horizontal" ? -targetPosition : 0;

//     currentPositionRef.current = { x: finalX, y: finalY };

//     controls
//       .start({
//         y: finalY,
//         x: finalX,
//         transition: {
//           duration: spinTimings.runningDuration,
//           ease: [0.22, 1, 0.6, 1],
//         },
//       })
//       .then(() => {
//         animationStateRef.current = "correcting";
//         startCorrectionAnimation(winningIndex, newItems);
//       });
//   }, [
//     winningItem,
//     orientation,
//     items,
//     calculateRandomOffset,
//     itemSize,
//     gap,
//     controls,
//     startCorrectionAnimation,
//     spinTimings.runningDuration,
//     isCurrentItemGolden,
//   ]);

//   // Store the function in ref
//   startRunningAnimationRef.current = startRunningAnimation;

//   // Animation logic - simple and clean
//   useEffect(() => {
//     if (!winningItem && animationStateRef.current !== "idle") {
//       animationStateRef.current = "idle";
//       startIdleAnimation();
//     } else if (
//       winningItem &&
//       (animationStateRef.current === "none" ||
//         animationStateRef.current === "idle")
//     ) {
//       animationStateRef.current = "running";
//       startRunningAnimation();
//     }
//   }, [winningItem, startIdleAnimation, startRunningAnimation]);

//   const containerStyle = useMemo(
//     () =>
//       ({
//         "--spinner-item-size": `${itemSize}px`,
//         "--spinner-item-gap": `${gap}px`,
//       }) as React.CSSProperties,
//     [itemSize, gap],
//   );

//   return (
//     <div
//       className={cn(
//         "relative grow-1 size-full fanimate-fade-in-up overflow-hidden",
//       )}
//       style={containerStyle}
//       ref={spinnerContainer}
//     >
//       <DebugContainer
//         title={`Spinner Debug (Seat ${seat})`}
//         draggable
//         resizable
//         data={{
//           animationState: animationStateRef.current,
//           winningItem: winningItem?.name || null,
//           isCurrentItemGolden,
//           isGoldenSpinActive: isGoldenSpinActiveRef.current,
//           round,
//           gameMode,
//         }}
//         toggles={[
//           {
//             label: "Force Golden Spin",
//             checked: debugForceGoldenSpin,
//             onChange: setDebugForceGoldenSpin,
//           },
//         ]}
//       />
//       {winningItem && (
//         <motion.div
//           className={`absolute top-1/2 z-[999] mt-[calc(var(--spinner-item-size)/2-8px)] flex w-full -translate-y-1/2 flex-col items-center justify-center gap-1`}
//           animate={displayItemControls}
//           initial={{ opacity: 0, y: 20 }}
//         >
//           {/* Only show item details if not showing gold dummy */}
//           {winDisplay && (
//             <>
//               <div className="relative z-[999] flex w-auto overflow-hidden truncate">
//                 <ItemName
//                   spinItem
//                   name={winningItem.name}
//                   color={winningItem.color}
//                   //   displayWearContainer={true}
//                 />
//               </div>
//               <div className="relative z-[999] flex items-center justify-center gap-1.5 text-base font-bold leading-none text-white max-md:text-sm">
//                 <Coin className="!size-3.5" />
//                 {commafy(winningItem.price)}
//               </div>
//             </>
//           )}
//         </motion.div>
//       )}
//       <motion.div
//         className={cn(
//           "flex h-full w-full items-center justify-start top-0 gap-[var(--spinner-item-gap)]",
//           orientation === "horizontal" ? "flex-row" : "flex-col",
//           "*:relative *:shrink-0 *:flex *:items-center *:justify-center *:size-[var(--spinner-item-size)]",
//         )}
//         animate={controls}
//       >
//         {items.map((item, index) => (
//           <SpinItem
//             key={`${item.id}-${index}`}
//             ref={setItemRef(index)}
//             index={index}
//             item={item}
//           />
//         ))}
//       </motion.div>

//       {/* Top and bottom vignette overlay*/}
//       {orientation === "vertical" && (
//         <>
//           {/* Top vignette */}
//           <div
//             className={cn(
//               "pointer-events-none absolute inset-x-0 top-0 z-[200]",
//               "h-[calc(var(--spinner-item-size)*0.8)]",
//               "bg-gradient-to-b from-dark-3 via-dark-3/20 to-transparent",
//             )}
//           />
//           {/* Bottom vignette */}
//           <div
//             className={cn(
//               "pointer-events-none absolute inset-x-0 bottom-0 z-[200]",
//               "h-[calc(var(--spinner-item-size)*0.8)]",
//               "bg-gradient-to-t from-dark-3 via-dark-3/20 to-transparent",
//             )}
//           />
//           {/* Center Brightness */}
//           <div
//             className={cn(
//               "pointer-events-none absolute inset-x-0 top-1/2 z-[220] -translate-y-1/2",
//               "h-[calc(var(--spinner-item-size)*2)]",
//             )}
//             style={{
//               backdropFilter: "brightness(1.2) saturate(1.05)",
//               WebkitBackdropFilter: "brightness(1.2) saturate(1.05)",
//               // Feather edges: transparent -> opaque -> transparent within the band
//               maskImage:
//                 "linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0.25) 30%, rgba(0,0,0,0.35) 70%, rgba(0,0,0,0) 100%)",
//               WebkitMaskImage:
//                 "linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0.25) 30%, rgba(0,0,0,0.35) 70%, rgba(0,0,0,0) 100%)",
//             }}
//           />
//           {/* On reveal vignette increase*/}
//           <motion.div
//             className={cn(
//               "pointer-events-none absolute inset-x-0 top-1/2 z-[221] -translate-y-1/2",
//               "h-[calc(var(--spinner-item-size)*2)]",
//             )}
//             animate={vignetteControls}
//             initial={{ opacity: 0 }}
//             style={{
//               backdropFilter: "brightness(1.35) saturate(1.15)",
//               WebkitBackdropFilter: "brightness(1.35) saturate(1.15)",
//               maskImage:
//                 "linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0.35) 30%, rgba(0,0,0,0.45) 70%, rgba(0,0,0,0) 100%)",
//               WebkitMaskImage:
//                 "linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0.35) 30%, rgba(0,0,0,0.45) 70%, rgba(0,0,0,0) 100%)",
//             }}
//           />
//           <motion.div animate={vignetteControls} initial={{ opacity: 0 }}>
//             <div
//               className={cn(
//                 "pointer-events-none absolute inset-x-0 top-0 z-[200]",
//                 "h-[calc(var(--spinner-item-size)*1.2)]",
//                 "bg-gradient-to-b from-dark-3 via-dark-3/80 to-transparent",
//               )}
//             />
//             {/* Bottom vignette */}
//             <div
//               className={cn(
//                 "pointer-events-none absolute inset-x-0 bottom-0 z-[200]",
//                 "h-[calc(var(--spinner-item-size)*1.2)]",
//                 "bg-gradient-to-t from-dark-3 via-dark-3/80 to-transparent",
//               )}
//             />
//           </motion.div>
//         </>
//       )}
//     </div>
//   );
// });

// export default GameSpinner;
