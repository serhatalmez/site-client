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

// // import { ItemName } from "@/app/battles/components/item-name";
// // import {
// //   generateItems,
// //   GOLD_DUMMY_ITEM,
// //   SPINNER_CONSTANTS,
// // } from "@/app/battles/lib/spinner";
// import type { SpinItemRefHandle } from "@/components/new-spinner/spin-item";
// import SpinItem from "@/components/new-spinner/spin-item";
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

// import DebugContainer from "@/components/debug-container";
// import { CoinDisplayer } from "../coin-displayer";

// // Animation states
// type AnimationState =
//   | "not_initialized"
//   | "none"
//   | "running"
//   | "correcting"
//   | "finished";

// interface GameSpinnerStateInterface {
//   isGoldenSpin: boolean;
//   isFastSpin: boolean;
//   round: number;
//   drop: CaseSkinInterface | null;
// }

// // Unified spinner props interface
// interface GameSpinnerProps {
//   crate: CaseWithSkinsInterface;
//   seat?: number;
//   state: GameSpinnerStateInterface;
//   orientation?: "horizontal" | "vertical";
//   gameMode: "battle" | "case";
//   onFinish?: () => void;
//   waitForOtherGold?: boolean;
// }

// const GameSpinner = React.memo(function GameSpinner({
//   state: { isGoldenSpin, isFastSpin, round, drop },
//   seat = 0,
//   crate,
//   orientation = "vertical",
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
//   // const setItemRef = useCallback(
//   //   (index: number) => (el: SpinItemRefHandle | null) => {
//   //     itemRefs.current[index] = el;

//   //     if (
//   //       animationStateRef.current === "none" &&
//   //       index === SPINNER_CONSTANTS.START_INDEX
//   //     ) {
//   //       itemRefs.current[index]?.setActive(true);
//   //     }
//   //   },
//   //   [],
//   // );

//   // Animation state - using ref to prevent unnecessary re-renders
//   const animationStateRef = useRef<AnimationState>("not_initialized");
//   const currentCenterIndexRef = useRef<number>(SPINNER_CONSTANTS.START_INDEX);
//   const [items, setItems] = useState<CaseSkinInterface[]>([]);
//   const [winningItem, setWinningItem] = useState<CaseSkinInterface | null>(
//     null,
//   );
//   const [displaying, setDisplaying] = useState<boolean>(false);

//   // Refs for internal state management
//   const isGoldenSpinActiveRef = useRef(false);
//   const [debugForceGoldenSpin, setDebugForceGoldenSpin] = useState(false);
//   const currentPositionRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

//   const controls = useAnimation();
//   const displayItemControls = {
//     item_name: useAnimation(),
//     price: useAnimation(),
//   };

//   const goldenSpinEnabled = useMemo(() => isGoldenSpin, [isGoldenSpin]);

//   // Helper function to check if item should be shown as gold
//   const shouldShowAsGold = useCallback(
//     (item: CaseSkinInterface): boolean => {
//       if (debugForceGoldenSpin) return true;
//       if (!crate?.price) return false;
//       return isGoldenSpin && item?.price >= crate.price * 3;
//     },
//     [isGoldenSpin, crate?.price, debugForceGoldenSpin],
//   );

//   // Check if current winning item is eligible for golden spin
//   const isCurrentItemGolden = useMemo(() => {
//     return winningItem ? shouldShowAsGold(winningItem) : false;
//   }, [winningItem, shouldShowAsGold]);

//   // Fast spin timing adjustments
//   const spinTimings = useMemo(
//     () => ({
//       runningDuration: (() => {
//         const serverMs = serverInfo?.caseTimings?.NORMAL_SPIN;

//         return (serverMs as number) / 1000;
//       })(),
//       fastRunningDuration: (() => {
//         const serverMs = serverInfo?.caseTimings?.FAST_SPIN;
//         return (serverMs as number) / 1000;
//       })(),
//       correctionDuration: isFastSpin
//         ? SPINNER_CONSTANTS.FAST_CORRECTION_DURATION
//         : SPINNER_CONSTANTS.CORRECTION_DURATION,
//       normalDisplayDuration: serverInfo?.caseTimings?.NORMAL_DELAY as number,
//       displayDuration:
//         isCurrentItemGolden && !isGoldenSpinActiveRef.current
//           ? (serverInfo?.caseTimings?.NORMAL_DELAY as number)
//           : isFastSpin
//             ? (serverInfo?.caseTimings?.FAST_DELAY as number)
//             : (serverInfo?.caseTimings?.NORMAL_DELAY as number),
//       goldenAnimationDuration: serverInfo?.caseTimings
//         ?.GOLDEN_ANIMATION as number,
//     }),
//     [isFastSpin, items, serverInfo, isCurrentItemGolden],
//   );

//   const itemSize = useMemo(
//     () =>
//       isMobile
//         ? SPINNER_CONSTANTS.ITEM_SIZE_MOBILE
//         : SPINNER_CONSTANTS.ITEM_SIZE_DESKTOP,
//     [isMobile],
//   );

//   const gap = SPINNER_CONSTANTS.GAP;

//   // Generic animation function for switching items with smooth transitions
//   const animateItemSwitch = useCallback(
//     async (
//       generateNewItems: () => CaseSkinInterface[],
//       onItemsGenerated?: (newItems: CaseSkinInterface[]) => void,
//       preservePosition: boolean = false,
//     ): Promise<CaseSkinInterface[]> => {
//       log(`Animating item switch...`);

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
//           SPINNER_CONSTANTS.START_INDEX * (itemSize + gap) + itemSize / 2;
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

//   // Debug information is now available through the DebugContainer component

//   const generateInitialItems = useCallback(() => {
//     if (!crate) return;

//     isGoldenSpinActiveRef.current = false;

//     // Stable base seed per game/seat/crate to avoid unintended reorders between phases
//     const itemSeed = `${gameMode}-${crate.id}-${round}-${seat}`;
//     const generatedItems = generateItems({
//       seed: itemSeed,
//       crate,
//       isGoldenRound: false,
//       isGoldenActive: isGoldenSpin,
//       isFastSpin,
//     });

//     log(`Generating initial items with seed: ${itemSeed}`);

//     // center the spinner on the START_INDEX item
//     if (spinnerContainer.current) {
//       const containerCenter =
//         orientation === "vertical"
//           ? spinnerContainer.current.offsetHeight / 2
//           : spinnerContainer.current.offsetWidth / 2;

//       // Calculate position to center the START_INDEX item in the viewport
//       const itemStartPos = SPINNER_CONSTANTS.START_INDEX * (itemSize + gap);
//       const itemCenterOffset = itemSize / 2;
//       const startPos = itemStartPos + itemCenterOffset - containerCenter;

//       const startY = orientation === "vertical" ? -startPos : 0;
//       const startX = orientation === "horizontal" ? -startPos : 0;

//       currentPositionRef.current = { x: startX, y: startY };
//       controls.set({
//         y: startY,
//         x: startX,
//       });
//     }

//     return generatedItems;
//   }, [crate, gameMode, round, seat, isGoldenSpin, isFastSpin]);

//   // Generate initial items
//   useEffect(() => {
//     const items = generateInitialItems();

//     if (!items) return;

//     setItems(items);
//   }, [crate, gameMode, seat]);

//   // Regenerate items when golden spin debug toggle changes (only when not spinning)
//   useEffect(() => {
//     if (
//       !crate ||
//       animationStateRef.current === "running" ||
//       animationStateRef.current === "correcting"
//     )
//       return;

//     if (animationStateRef.current === "not_initialized") {
//       animationStateRef.current = "none";
//       return;
//     }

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
//             itemRefs.current[currentCenterIndexRef.current]?.setActive(false);

//             currentCenterIndexRef.current = index;

//             soundManager.play(SOUND_KEYS.BATTLES_CLICK);
//             itemRefs.current[index]?.setActive(true);
//           }
//         });
//       },
//       {
//         root: spinnerContainer.current,
//         rootMargin:
//           orientation === "horizontal"
//             ? "0px -43% 0px -43%"
//             : "-45% 0px -45% 0px",
//         threshold: orientation === "horizontal" ? 0.5 : 0.2,
//       },
//     );

//     intersectionObserver.current = observer;

//     // Observe all items
//     itemRefs.current.forEach((item) => {
//       if (item?.divRef.current) observer.observe(item.divRef.current);
//     });

//     return () => {
//       observer.disconnect();
//       intersectionObserver.current = null;
//     };
//   }, [items, orientation, itemSize]);

//   const calculateRandomOffset = useCallback(() => {
//     const maxOffset = (itemSize / 2) * 0.8; // 95% of half item size
//     return Math.floor(Math.random() * (2 * maxOffset + 1)) - maxOffset;
//   }, [itemSize]);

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
//           ? spinTimings.normalDisplayDuration +
//             spinTimings.goldenAnimationDuration +
//             spinTimings.runningDuration +
//             200
//           : 0;

//       log(
//         `Displaying winning item: finalReveal=${!isCurrentItemGolden || isGoldenSpinActiveRef.current ? "true" : "false"}, goldenIndicative=${isGoldenSpin && isCurrentItemGolden ? "true" : "false"}`,
//       );

//       const isFinalReveal =
//         !isCurrentItemGolden || isGoldenSpinActiveRef.current;

//       const displayTimeoutId = setTimeout(() => {
//         if (isFinalReveal) {
//           soundManager.play(SOUND_KEYS.BATTLE_BAG_DROP);
//           setDisplaying(true);
//           animationStateRef.current = "finished";
//         }

//         itemRefs.current[winningIndex]?.setWinning(true);
//       }, 100);

//       const goldenTimeoutId = setTimeout(
//         () => {
//           if (!crate) return;

//           log("Displaying winning item");

//           if (isCurrentItemGolden && !isGoldenSpinActiveRef.current) {
//             log("Starting golden spin - switching to golden items");
//             isGoldenSpinActiveRef.current = true;

//             // Hide display items and switch to golden items

//             // Generate golden items and start second spin
//             animateItemSwitch(() => {
//               const goldenItemSeed = `${gameMode}-${crate.id}-${round}-${seat}-golden`;
//               return generateItems({
//                 seed: goldenItemSeed,
//                 crate,
//                 isGoldenRound: true,
//                 isGoldenActive: isGoldenSpin || debugForceGoldenSpin,
//               });
//             }).then((items) => {
//               // After golden items are loaded, immediately start the second spin
//               currentCenterIndexRef.current = SPINNER_CONSTANTS.START_INDEX;
//               animationStateRef.current = "running";

//               // Start the second spin immediately
//               startRunningAnimation(items, winningItem as CaseSkinInterface);
//             });
//           }
//         },
//         200 +
//           extraWaitForOtherGold +
//           (isCurrentItemGolden && !isGoldenSpinActiveRef.current
//             ? spinTimings.goldenAnimationDuration - 200
//             : 0),
//       );

//       return () => {
//         clearTimeout(displayTimeoutId);
//         clearTimeout(goldenTimeoutId);
//       };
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
//       waitForOtherGold,
//     ],
//   );

//   useEffect(() => {
//     if (displaying) {
//       displayItemControls.item_name.start({
//         opacity: 1,
//         y: 0,
//         scale: 1,
//         transition: { duration: 0.2, ease: [0.08, 0.82, 0.17, 1] },
//       });
//       displayItemControls.price.start({
//         opacity: 1,
//         y: 0,
//         scale: 1,
//         transition: { duration: 0.2, ease: [0.08, 0.82, 0.17, 1] },
//       });
//     } else {
//       displayItemControls.item_name.set({
//         opacity: 0,
//         y: -12,
//         scale: 0.8,
//       });

//       displayItemControls.price.set({
//         opacity: 0,
//         y: 12,
//         scale: 0.8,
//       });
//     }
//   }, [displaying, displayItemControls]);

//   useEffect(() => {
//     if (drop) {
//       animationStateRef.current = "none";

//       setDisplaying(false);

//       log(`No winning drop - resetting spinner state`);

//       setWinningItem({
//         ...drop,
//         additionalData: {
//           ...drop?.additionalData,
//           roundIndex: round,
//         },
//       });

//       log(
//         `New winning drop received: name="${drop.name}", price=${drop.price}, goldenEligible=${shouldShowAsGold(drop) ? "true" : "false"}`,
//       );
//     }
//   }, [drop, round, log, shouldShowAsGold]);

//   const startRunningAnimation = useCallback(
//     (
//       generatedItems: CaseSkinInterface[],
//       passedWinningItem: CaseSkinInterface,
//     ) => {
//       if (!passedWinningItem || !spinnerContainer.current) return;

//       const containerCenter =
//         orientation === "vertical"
//           ? spinnerContainer.current.offsetHeight / 2
//           : spinnerContainer.current.offsetWidth / 2;

//       // Use current center index + RUN_AHEAD_ITEMS for winning index (dynamic positioning)

//       const runningGoldenSpin =
//         isGoldenSpinActiveRef.current && isCurrentItemGolden;

//       const winningIndex =
//         (SPINNER_CONSTANTS.START_INDEX +
//           (isFastSpin && !runningGoldenSpin ? 20 : 40)) %
//         SPINNER_CONSTANTS.NUMBER_OF_ITEMS;

//       log(
//         `Start spinning: targetIndex=${winningIndex}, item="${passedWinningItem.name}", duration=${spinTimings.runningDuration}s`,
//       );

//       // Prepare items for spinning - golden dummy for first golden spin, actual item otherwise
//       const newItems = [...generatedItems];
//       newItems[winningIndex] =
//         isCurrentItemGolden && !runningGoldenSpin
//           ? GOLD_DUMMY_ITEM
//           : passedWinningItem;

//       setItems(newItems);

//       // Calculate target position and start spinning animation
//       const randomOffset = calculateRandomOffset();
//       const itemPosition =
//         winningIndex * (itemSize + gap) + itemSize / 2 + randomOffset;
//       const targetPosition = itemPosition - containerCenter;

//       // Start the spinning animation
//       const finalY = orientation === "vertical" ? -targetPosition : 0;
//       const finalX = orientation === "horizontal" ? -targetPosition : 0;

//       currentPositionRef.current = { x: finalX, y: finalY };

//       controls
//         .start({
//           y: finalY,
//           x: finalX,
//           transition: {
//             duration:
//               !runningGoldenSpin && isFastSpin
//                 ? spinTimings.fastRunningDuration
//                 : spinTimings.runningDuration,
//             ease: [0.1, -0.1, 0.25, 1],
//           },
//         })
//         .then(() => {
//           animationStateRef.current = "correcting";
//           startCorrectionAnimation(winningIndex, newItems);
//         });
//     },
//     [
//       orientation,
//       items,
//       calculateRandomOffset,
//       itemSize,
//       gap,
//       controls,
//       startCorrectionAnimation,
//       spinTimings.runningDuration,
//       isCurrentItemGolden,
//     ],
//   );

//   useEffect(() => {
//     if (winningItem && animationStateRef.current === "none") {
//       const items = generateInitialItems();

//       if (!items) return;

//       log(`Triggering spin animation`);
//       animationStateRef.current = "running";
//       startRunningAnimation(items, winningItem);
//     }
//   }, [winningItem]);

//   // useEffect(() => {
//   //   // listen for blur (tab switch) to pause animations
//   //   const handleVisibilityChange = () => {
//   //     if (document.hidden) {
//   //       controls.stop();
//   //     } else {
//   //       // Resume animation to current position
//   //       controls.start({
//   //         y: currentPositionRef.current.y,
//   //         x: currentPositionRef.current.x,
//   //         transition: {
//   //           duration: 0.5,
//   //           ease: "easeOut",
//   //         },
//   //       });
//   //     }
//   //   };

//   //   document.addEventListener("visibilitychange", handleVisibilityChange);

//   //   return () => {
//   //     document.removeEventListener("visibilitychange", handleVisibilityChange);
//   //   };
//   // }, []);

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
//         "relative grow size-full fanimate-fade-in-up overflow-hidden h-[350px]",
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
//       {winningItem && displaying && (
//         <div
//           className={`absolute top-1/2 z-999 flex h-[calc(var(--spinner-item-size)+40px)] w-full -translate-y-1/2 flex-col items-center justify-between pb-2`}
//         >
//           <>
//             <motion.div
//               animate={displayItemControls.item_name}
//               initial={{ opacity: 0, y: -12, scale: 0.8 }}
//               className="relative z-999 flex w-auto overflow-hidden"
//             >
//               <ItemName
//                 spinItem
//                 name={winningItem.name}
//                 color={winningItem.color}
//               />
//             </motion.div>
//             <motion.div
//               animate={displayItemControls.price}
//               initial={{ opacity: 0, y: -12, scale: 0.8 }}
//               className="relative z-999"
//             >
//               <CoinDisplayer
//                 amount={
//                   animationStateRef.current !== "running"
//                     ? winningItem.price || 0
//                     : 0
//                 }
//                 size="md"
//               />
//             </motion.div>
//           </>
//         </div>
//       )}
//       <motion.div
//         className={cn(
//           "flex h-full w-full items-center justify-start top-0 gap-(--spinner-item-gap)",
//           orientation === "horizontal" ? "flex-row" : "flex-col",
//           "*:relative *:shrink-0 *:flex *:items-center *:justify-center *:size-(--spinner-item-size)",
//         )}
//         animate={controls}
//       >
//         {items.map((item, index) => (
//           <SpinItem
//             key={`${item.id}-${index}-${round}`}
//             ref={setItemRef(index)}
//             index={index}
//             item={item}
//           />
//         ))}
//       </motion.div>
//       <div
//         className={cn("absolute inset-0 pointer-events-none size-full")}
//         style={{
//           backgroundImage:
//             orientation === "vertical"
//               ? "linear-gradient(to bottom, #14171A, transparent 20%, transparent 80%, #14171A)"
//               : "linear-gradient(to right, #14171A, transparent 20%, transparent 80%, #14171A)",
//         }}
//       />
//     </div>
//   );
// });

// export default GameSpinner;
