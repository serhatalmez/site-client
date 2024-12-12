"use client";
import React from "react";

const CaseDetailPage = () => {
  return <div>CaseDetailPage</div>;

  // const { playSound } = useAppStore(

  //   useShallow((state) => ({ playSound: state.playSound })),
  // );
  // const router = useRouter();
  // const params = useParams();
  // const { allCases, getCases, openSoloCase, openDemoCase } = useBattleContext();
  // const [selectedNumber, setSelectedNumber] = useState(1);
  // const [state, setState] = useState<"PREPARING" | "SPINNING" | "COMPLETED">(
  //   "PREPARING",
  // );
  // const [drops, setDrops] = useState<ICaseSkin[][]>([]);
  // const [currentRound, setCurrentRound] = useState(-1);
  // const [isMobile, setIsMobile] = useState(false);
  // const [goldFix, setGoldFix] = useState<number>(-1);
  // // const [goldenSpin, setGoldenSpin] = useState(false);
  // const mockUser: IBattleUser = useMemo(
  //   () => ({
  //     id: "solo-user",
  //     displayName: "Player",
  //     role: "user",
  //     currentLevel: {
  //       Level: 1,
  //       Tier: "Gladiator",
  //     },
  //     team: 1,
  //     avatar: "",
  //     drops: [],
  //     xp: 0,
  //     isBot: false,
  //     seat: 0,
  //   }),
  //   [],
  // );
  // useEffect(() => {
  //   const checkMobile = () => {
  //     setIsMobile(window.innerWidth < 1024);
  //   };
  //   checkMobile();
  //   window.addEventListener("resize", checkMobile);
  //   return () => window.removeEventListener("resize", checkMobile);
  // }, []);
  // const caseName = decodeURIComponent(params.casesname as string).replace(
  //   /-/g,
  //   " ",
  // );
  // const caseData = allCases.find(
  //   (c) => c.name.toLowerCase() === caseName.toLowerCase(),
  // );
  // const roundDuration = () => {
  //   const casePrice = caseData?.price || 0;
  //   const isHighValueDrop = drops.some((drop) =>
  //     drop.some((item) => item.ticketEnd - item.ticketStart <= 10000),
  //   );
  //   return isHighValueDrop ? 20000 : 10000;
  // };
  // useEffect(() => {
  //   const isHighValueDrop = caseData
  //     ? drops.some((drop) =>
  //         drop.some((item) => item.price >= caseData.price * 3),
  //       )
  //     : false;
  //   const duration = isHighValueDrop ? 20000 : 10000;
  //   const timer = setTimeout(() => {
  //     setState("COMPLETED");
  //     setCurrentRound(-1);
  //   }, duration);
  //   return () => clearTimeout(timer);
  // }, [drops, caseData]);
  // const handleOpenCase = async () => {
  //   if (!caseData?.id) return;
  //   const res = await openSoloCase(caseData.id, selectedNumber);
  //   if (!res?.data) return;
  //   const newDrops = (res.data as unknown as { items: ICaseSkin[] }[]).map(
  //     (result) => {
  //       const wonItem = result.items[0];
  //       const matchedSkin = caseData.skins.find(
  //         (skin) => skin.id === wonItem.id,
  //       );
  //       const finalItem: ICaseSkin = {
  //         ...(matchedSkin || {}),
  //         id: wonItem.id,
  //         name: wonItem.name,
  //         price: wonItem.price,
  //         imageUrl: wonItem.imageUrl,
  //         ticketStart: wonItem.ticketStart,
  //         ticketEnd: wonItem.ticketEnd,
  //         odds: matchedSkin?.odds || 0,
  //         rarity: matchedSkin?.rarity || "consumer",
  //         color: matchedSkin?.color,
  //       };
  //       return [finalItem];
  //     },
  //   );
  //   setDrops(newDrops);
  //   setCurrentRound(0);
  //   setState("SPINNING");
  // };
  // const handleDemoSpin = async () => {
  //   if (!caseData?.id) return;
  //   const res = await openDemoCase(caseData.id, selectedNumber);
  //   if (!res?.data) return;
  //   const newDrops = (res.data as unknown as { items: ICaseSkin[] }[]).map(
  //     (result) => {
  //       const wonItem = result.items[0];
  //       const matchedSkin = caseData.skins.find(
  //         (skin) => skin.id === wonItem.id,
  //       );
  //       const finalItem: ICaseSkin = {
  //         ...(matchedSkin || {}),
  //         id: wonItem.id,
  //         name: wonItem.name,
  //         price: wonItem.price,
  //         imageUrl: wonItem.imageUrl,
  //         ticketStart: wonItem.ticketStart,
  //         ticketEnd: wonItem.ticketEnd,
  //         odds: matchedSkin?.odds || 0,
  //         rarity: matchedSkin?.rarity || "consumer",
  //         color: matchedSkin?.color,
  //       };
  //       return [finalItem];
  //     },
  //   );
  //   setDrops(newDrops);
  //   setCurrentRound(0);
  //   setState("SPINNING");
  // };
  // const userItems = useMemo(() => {
  //   if (currentRound === -1 || !drops.length) return [];
  //   const currentRoundDrops: ICaseSkin[] = [];
  //   drops.forEach((drop) => {
  //     if (drop && drop[currentRound]) {
  //       currentRoundDrops.push(drop[currentRound]);
  //     }
  //   });
  //   if (caseData) {
  //     const goldSpinSeat = currentRoundDrops.findIndex(
  //       (item) => item.price >= caseData.price * 3,
  //     );
  //     setGoldFix(goldSpinSeat);
  //   }
  //   return currentRoundDrops;
  // }, [drops, currentRound]);
  // if (!caseData) {
  //   getCases();
  //   return <div className="w-full p-8">Loading case data...</div>;
  // }
  // const spinnerProps = {
  //   user: mockUser,
  //   currentRound,
  //   state,
  //   type: "normal",
  //   className: "h-full w-full",
  //   currentCrate: caseData,
  //   useRoundElapseTime: 20000,
  //   useIsEnded: state === "COMPLETED",
  //   winning_item: undefined,
  //   drops: undefined,
  //   goldenSpin: true,
  // };
  // const shouldShowSidebarDrops = selectedNumber > 2 && !isMobile;
  // return (
  //   <div className="w-full">
  //     <div className="main-padding relative mt-2 w-full md:mt-8">
  //       <div className="flex w-full flex-col">
  //         <div className="flex w-full items-center gap-4">
  //           <div className="relative">
  //             <Button
  //               onClick={() => router.push("/cases")}
  //               variant={"secondary"}
  //             >
  //               <ArrowLeft className="size-4 md:size-5" />
  //               Back to Cases
  //             </Button>
  //             <Image
  //               src="/assets/v2/xmas/under_battle_back.webp"
  //               alt="snow"
  //               width={70}
  //               height={50}
  //               className="pointer-events-none absolute -bottom-6 left-8 z-50 -translate-x-1/2"
  //             />
  //           </div>
  //           <div className="h-5 border-r border-gray-secondary" />
  //           <div className="flex items-center gap-2">
  //             <div className="relative h-8 w-16 md:h-11 md:w-20">
  //               <Image
  //                 src={caseData.imageUrl}
  //                 alt={caseData.name}
  //                 fill
  //                 className="object-contain"
  //               />
  //             </div>
  //             <div className="flex flex-col">
  //               <span className="text-sm font-medium text-white">
  //                 {caseData.name}
  //               </span>
  //               <div className="flex items-center text-gold-main">
  //                 <Icons.Coin className="mr-1 size-4" />
  //                 <span className="text-sm font-semibold">
  //                   {commafy(caseData.price)}
  //                 </span>
  //               </div>
  //             </div>
  //           </div>
  //           <VolumeSlider
  //             className="!relative !w-auto"
  //             buttonSize="size-10"
  //             sliderClassName="right-0"
  //           />
  //         </div>
  //         <div className="h-2 md:h-7" />
  //         <div className="relative">
  //           <div className="absolute left-1/2 w-full -translate-x-1/2 border-t border-gray-secondary md:w-4/5 lg:w-[1250px]" />
  //         </div>
  //         <div className="h-2 md:h-6" />
  //       </div>
  //     </div>
  //     <div className="flex flex-col gap-4">
  //       <div className="flex h-fit w-full flex-col gap-4 lg:flex-row">
  //         <div
  //           className={`flex w-full flex-col rounded-lg bg-dark-secondary lg:w-72 ${
  //             selectedNumber <= 2
  //               ? "h-[280px] md:h-[384px]"
  //               : "h-[280px] md:h-[768px]"
  //           }`}
  //         >
  //           <div className="flex-colounded-lg relative flex w-full bg-dark-secondary">
  //             <div className="flex w-full flex-col p-2.5">
  //               <SnowEffect />
  //               <div className="relative h-24 w-full transition-transform duration-300 hover:rotate-1 hover:scale-105 md:h-36">
  //                 <Image
  //                   src={caseData.imageUrl}
  //                   alt={caseData.name}
  //                   fill
  //                   className="object-contain"
  //                 />
  //               </div>
  //               <div className="mb-1 text-center text-white md:mb-2">
  //                 {caseData.name}
  //               </div>
  //               <div className="mb-1 flex items-center justify-center text-gold-main md:mb-2">
  //                 <Icons.Coin className="mr-1 size-4 md:mr-2 md:size-5" />
  //                 <span className="text-sm md:text-base lg:text-lg">
  //                   {commafy(caseData.price)}
  //                 </span>
  //               </div>
  //               <div className="mb-2 flex justify-center gap-1 md:mb-3">
  //                 {[1, 2, 3, 4].map((num) => (
  //                   <button
  //                     key={num}
  //                     onClick={() => setSelectedNumber(num)}
  //                     className={`size-6 rounded-md border border-zinc-900 shadow-sm md:size-8 ${
  //                       selectedNumber === num
  //                         ? "bg-gray-primary text-white"
  //                         : "bg-gray-secondary text-white hover:bg-gray-17"
  //                     }`}
  //                     disabled={state === "SPINNING"}
  //                   >
  //                     {num}
  //                   </button>
  //                 ))}
  //               </div>
  //               <div className="mt-auto space-y-1 md:space-y-2">
  //                 <Button
  //                   variant="default"
  //                   size="sm"
  //                   className="md:size-md w-full"
  //                   onClick={handleOpenCase}
  //                   disabled={state === "SPINNING"}
  //                 >
  //                   Open for {commafy(caseData.price * selectedNumber)}
  //                 </Button>
  //                 <Button
  //                   variant="secondary"
  //                   size="sm"
  //                   className="md:size-md w-full"
  //                   onClick={handleDemoSpin}
  //                   disabled={state === "SPINNING"}
  //                 >
  //                   Demo Spin
  //                 </Button>
  //               </div>
  //             </div>
  //           </div>
  //           {shouldShowSidebarDrops && (
  //             <div className="flex-2 overflow-y-auto">
  //               <CaseContents scaleFactor={0.5} caseData={caseData} />
  //             </div>
  //           )}
  //         </div>
  //         <div
  //           className={`flex w-full flex-col gap-2 md:gap-4 lg:max-w-5xl ${
  //             selectedNumber <= 2
  //               ? "h-[280px] md:h-[384px]"
  //               : "h-[560px] md:h-[768px]"
  //           }`}
  //         >
  //           {Array.from({ length: selectedNumber }).map((_, index: number) => (
  //             <div key={index} className="relative size-full flex-1">
  //               <Spinner
  //                 {...spinnerProps}
  //                 seat={index}
  //                 winning_item={userItems[index]}
  //                 drops={drops[index]}
  //                 isSolo={true}
  //                 useRoundElapsedTime={{
  //                   currentRoundDuration: roundDuration(),
  //                   timeUntilNextRound: 0,
  //                   currentRoundElapsedTime: 0,
  //                 }}
  //                 playSound={playSound}
  //                 goldSpinSoundSeat={goldFix}
  //               />
  //             </div>
  //           ))}
  //         </div>
  //       </div>
  //       <CaseContents scaleFactor={1} caseData={caseData} />
  //     </div>
  //   </div>
  // );
};

export default CaseDetailPage;
