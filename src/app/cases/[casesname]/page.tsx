"use client";

import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";

import { Button } from "@/components/ui/button";
import { VolumeSlider } from "@/components/volume-slider";

// // Types
// type SpinState = "PREPARING" | "SPINNING" | "COMPLETED";
// interface CaseData {
//   id: string;
//   name: string;
//   price: number;
//   imageUrl: string;
//   skins: ICaseSkin[];
// }

// // Constants
// const MOBILE_BREAKPOINT = 1024;
// const SPIN_DURATIONS = {
//   HIGH_VALUE: 20000,
//   NORMAL: 10000,
// };
// const HIGH_VALUE_MULTIPLIER = 3;

// // Memoized Components
// const Header = memo(
//   ({ caseData, onBack }: { caseData: CaseData; onBack: () => void }) => (
//     <div className="flex w-full items-center gap-4">
//       <div className="relative">
//         <Button onClick={onBack} variant="secondary">
//           <ArrowLeft className="size-4 md:size-5" />
//           Back to Cases
//         </Button>
//         <Image
//           src="https://cdn.csgold.bet/assets/v2/xmas/under_battle_back.webp"
//           alt="snow"
//           width={70}
//           height={50}
//           className="pointer-events-none absolute -bottom-6 left-8 z-50 -translate-x-1/2"
//         />
//       </div>
//       <div className="h-5 border-r border-gray-secondary" />
//       <CaseInfo caseData={caseData} />
//       <VolumeSlider
//         className="!relative !w-auto"
//         buttonSize="size-10"
//         sliderClassName="right-0"
//       />
//     </div>
//   ),
// );

// const CaseInfo = memo(({ caseData }: { caseData: CaseData }) => (
//   <div className="flex items-center gap-2">
//     <div className="relative h-8 w-16 md:h-11 md:w-20">
//       <Image
//         src={caseData.imageUrl}
//         alt={caseData.name}
//         fill
//         className="object-contain"
//       />
//     </div>
//     <div className="flex flex-col">
//       <span className="text-sm font-medium text-white">{caseData.name}</span>
//       <div className="flex items-center text-gold-main">
//         <Icons.Coin className="mr-1 size-4" />
//         <span className="text-sm font-semibold">{commafy(caseData.price)}</span>
//       </div>
//     </div>
//   </div>
// ));

// const NumberSelector = memo(
//   ({
//     selectedNumber,
//     onSelect,
//     disabled,
//   }: {
//     selectedNumber: number;
//     onSelect: (num: number) => void;
//     disabled: boolean;
//   }) => (
//     <div className="mb-2 flex justify-center gap-1 md:mb-3">
//       {[1, 2, 3, 4].map((num) => (
//         <button
//           key={num}
//           onClick={() => onSelect(num)}
//           className={`size-6 rounded-md border border-zinc-900 shadow-sm md:size-8 ${
//             selectedNumber === num
//               ? "bg-gray-primary text-white"
//               : "bg-gray-secondary text-white hover:bg-gray-b"
//           }`}
//           disabled={disabled}
//         >
//           {num}
//         </button>
//       ))}
//     </div>
//   ),
// );

const CaseDetailPage = () => {
  const params = useParams();
  const caseName = decodeURIComponent(params.casesname as string).replace(
    /-/g,
    " ",
  );
  return (
    <>
      <div className="z-0 flex w-full items-center justify-center">
        <div className="main-padding flex w-full flex-col items-center gap-4 text-white">
          <div className="relative flex w-full items-center justify-between gap-4 rounded-md bg-dark-secondary p-4">
            <div className="left relative z-10 flex items-center max-md:justify-between">
              <Link href="/cases/" className="relative">
                <Button size={"icon"} variant="secondary" className="relative">
                  <ChevronLeft className="size-5" />
                </Button>
              </Link>
            </div>
            <div className="flex">
              <div className="flex flex-col items-center">
                <span className="font-medium capitalize text-foreground">
                  {caseName}
                </span>
              </div>
            </div>
            <div className="flex">
              <VolumeSlider
                className="relative w-max"
                buttonSize="size-10"
                left
              />
            </div>
          </div>
          <div className="relative flex w-full items-center justify-between gap-4 rounded-md bg-dark-secondary p-4">
            <div className="relative flex w-full items-center justify-center p-4">
              <span className="text-sm font-medium text-foreground">
                Cases feature is currently disabled, please check back later.
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );

  // State and hooks
  // const [state, setState] = useState<SpinState>("PREPARING");
  // const [selectedNumber, setSelectedNumber] = useState(1);
  // const [drops, setDrops] = useState<ICaseSkin[][]>([]);
  // const [currentRound, setCurrentRound] = useState(-1);
  // const queryClient = useQueryClient();
  // const router = useRouter();
  // const params = useParams();
  // const { playSound } = useAppStore(
  //   useShallow((state) => ({ playSound: state.playSound })),
  // );
  // // Memoized values
  // const mockUser = useMemo<IBattleUser>(
  //   () => ({
  //     id: "solo-user",
  //     displayName: "Player",
  //     role: "user",
  //     currentLevel: { Level: 1, Tier: "Gladiator" },
  //     team: 1,
  //     avatar: "",
  //     drops: [],
  //     xp: 0,
  //     isBot: false,
  //     seat: 0,
  //   }),
  //   [],
  // );
  // const caseName = decodeURIComponent(params.casesname as string).replace(
  //   /-/g,
  //   " ",
  // );
  // const caseData = useMemo(
  //   () =>
  //     queryClient
  //       .getQueryData<CaseData[]>([BATTLES_QUERY_KEYS.GET_CASES])
  //       ?.find((c) => c.name === caseName),
  //   [caseName],
  // );
  // // Handlers
  // const handleOpenCase = useCallback(async () => {
  //   if (!caseData?.id) return;
  //   try {
  //     const res = await openSoloCase(caseData.id, selectedNumber);
  //     if (!res?.data) return;
  //     const newDrops = processDropsData(res.data, caseData);
  //     setDrops(newDrops);
  //     setCurrentRound(0);
  //     setState("SPINNING");
  // }, [caseData, selectedNumber]);
  // const handleDemoSpin = useCallback(async () => {
  //   if (!caseData?.id) return;
  //   try {
  //     const res = await openDemoCase(caseData.id, selectedNumber);
  //     if (!res?.data) return;
  //     const newDrops = processDropsData(res.data, caseData);
  //     setDrops(newDrops);
  //     setCurrentRound(0);
  //     setState("SPINNING");
  //   } catch (error) {
  //     console.error("Error demo spinning:", error);
  //   }
  // }, [caseData, selectedNumber]);
  // useEffect(() => {
  //   if (!caseData || !drops.length) return;
  //   const isHighValueDrop = drops.some((drop) =>
  //     drop.some((item) => item.price >= caseData.price * HIGH_VALUE_MULTIPLIER),
  //   );
  //   const duration = isHighValueDrop
  //     ? SPIN_DURATIONS.HIGH_VALUE
  //     : SPIN_DURATIONS.NORMAL;
  //   const timer = setTimeout(() => {
  //     setState("COMPLETED");
  //     setCurrentRound(-1);
  //   }, duration);
  //   return () => clearTimeout(timer);
  // }, [drops, caseData]);
  // const shouldShowSidebarDrops = selectedNumber > 2 && !isMobile;
  // const spinnerHeight =
  //   selectedNumber <= 2 ? "h-[280px] md:h-[384px]" : "h-[560px] md:h-[768px]";
  // return (
  //   <div className="w-full">
  //     <div className="main-padding relative mt-2 w-full md:mt-8">
  //       <Header caseData={caseData} onBack={() => router.push("/cases")} />
  //       <Divider />
  //     </div>
  //     <div className="flex flex-col gap-4">
  //       <div className="flex h-fit w-full flex-col gap-4 lg:flex-row">
  //         <CaseSidebar
  //           caseData={caseData}
  //           selectedNumber={selectedNumber}
  //           onNumberSelect={setSelectedNumber}
  //           onOpenCase={handleOpenCase}
  //           onDemoSpin={handleDemoSpin}
  //           isSpinning={state === "SPINNING"}
  //           shouldShowSidebarDrops={shouldShowSidebarDrops}
  //         />
  //         <SpinnerSection
  //           spinnerProps={{
  //             user: mockUser,
  //             currentRound,
  //             state,
  //             type: "normal",
  //             className: "h-full w-full",
  //             currentCrate: caseData,
  //             useRoundElapseTime: SPIN_DURATIONS.HIGH_VALUE,
  //             useIsEnded: state === "COMPLETED",
  //             goldenSpin: true,
  //             isSolo: true,
  //             playSound,
  //             goldSpinSoundSeat: goldFix,
  //           }}
  //           selectedNumber={selectedNumber}
  //           drops={drops}
  //           height={spinnerHeight}
  //         />
  //       </div>
  //       <CaseContents scaleFactor={1} caseData={caseData} />
  //     </div>
  //   </div>
  // );
};

export default CaseDetailPage;
