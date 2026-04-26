// import Image from "next/image";
// import React, { useEffect } from "react";

// import { CoinDisplayer } from "@/components/coin-displayer";
// import { Button } from "@/components/ui/button";
// // import { EventVariant, Leaderboard } from "@/features/leaderboard/types";
// import { cn } from "@/lib/utils";

// interface VariantConfig {
//   primaryColor: string;
//   active: string;
//   borderColor: string;
//   description: string;
//   button: {
//     variant: "white" | "secondary";
//     icon?: React.ReactNode;
//     text: string;
//   };
//   hasBackgroundImage: boolean;
//   imagePath: string;
// }

// const EventCard = ({
//   // leaderboard,
//   isActive,
//   onClick,
//   onLearnMore,
// }: {
//   // leaderboard: Leaderboard;
//   isActive: boolean;
//   onClick: () => void;
//   onLearnMore: () => void;
// }) => {
//   const daysRef = React.useRef<HTMLSpanElement>(null);
//   const hoursRef = React.useRef<HTMLSpanElement>(null);
//   const minutesRef = React.useRef<HTMLSpanElement>(null);
//   const progressRef = React.useRef<SVGCircleElement>(null);
//   // const variants: Record<EventVariant, VariantConfig> = {
//   //   WEEKLY: {
//   //     primaryColor: "#FFA43F",
//   //     borderColor: "border-[#DC7E20]/10 hover:border-[#DC7E20]/20",
//   //     active: "border-[#DC7E20]/30",
//   //     description: "Finish your week with a banger, my guy!",
//   //     button: {
//   //       variant: "white" as const,
//   //       text: "Learn More",
//   //     },
//   //     hasBackgroundImage: true,
//   //     imagePath: "/assets/landing/orange-event-card.png",
//   //   },
//   //   DAILY: {
//   //     primaryColor: "#595EFF",
//   //     borderColor: "border-[#2065DC]/10 hover:border-[#2065DC]/20",
//   //     active: "border-[#2065DC]/30",
//   //     description: "Finish your day with a banger, my guy!",
//   //     button: {
//   //       variant: "white" as const,
//   //       text: "Learn More",
//   //     },
//   //     hasBackgroundImage: true,
//   //     imagePath: "/assets/landing/blue-event-card.png",
//   //   },
//   //   CUSTOM: {
//   //     primaryColor: "#595EFF",
//   //     borderColor: "border-[#2065DC]/10 hover:border-[#2065DC]/20",
//   //     active: "border-[#2065DC]/30",
//   //     description: "Finish your day with a banger, my guy!",
//   //     button: {
//   //       variant: "white" as const,
//   //       text: "Learn More",
//   //     },
//   //     hasBackgroundImage: true,
//   //     imagePath: "/assets/landing/blue-event-card.png",
//   //   },
//   // };

//   // const config = variants[leaderboard.type];

//   useEffect(() => {
//     const updateTimer = () => {
//       // if (!leaderboard.endDate) return;

//       // const end = new Date(leaderboard.endDate).getTime();
//       const now = new Date().getTime();
//       const difference = end - now;

//       if (difference > 0) {
//         const days = Math.floor(difference / (1000 * 60 * 60 * 24))
//           .toString()
//           .padStart(2, "0");
//         const hours = Math.floor(
//           (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
//         )
//           .toString()
//           .padStart(2, "0");
//         const minutes = Math.floor(
//           (difference % (1000 * 60 * 60)) / (1000 * 60),
//         )
//           .toString()
//           .padStart(2, "0");
//         const seconds = Math.floor((difference % (1000 * 60)) / 1000)
//           .toString()
//           .padStart(2, "0");

//         if (daysRef.current) daysRef.current.textContent = days;
//         if (hoursRef.current) hoursRef.current.textContent = hours;
//         if (minutesRef.current) minutesRef.current.textContent = minutes;
//         const totalMinutes = 1440; // TODO: This should be dynamic based on event duration
//         const remainingMinutes =
//           parseInt(hours) * 60 + parseInt(minutes) + parseInt(seconds) / 60;
//         const progress = (remainingMinutes / totalMinutes) * 100;
//         if (progressRef.current) {
//           const circumference = 2 * Math.PI * 52.5;
//           progressRef.current.style.strokeDashoffset = `${circumference * (1 - progress / 100)}`;
//         }
//       }
//     };

//     updateTimer();
//     const timer = setInterval(updateTimer, 1000);

//     return () => clearInterval(timer);
//   }, [leaderboard.endDate]);

//   return (
//     <div
//       className={cn(
//         "relative flex size-full items-center justify-between rounded-xl border-2 p-4 cursor-pointer transition-colors duration-300",
//         `${config.borderColor}`,
//         isActive && config.active,
//       )}
//       onClick={onClick}
//     >
//       {config.hasBackgroundImage && config.imagePath && (
//         <div className="pointer-events-none absolute right-0 top-0 size-full">
//           <Image
//             src={config.imagePath}
//             alt="Event Card"
//             layout="fill"
//             objectFit="cover"
//             className="rounded-[10px]"
//           />
//         </div>
//       )}
//       <div className="z-50 flex size-full flex-col justify-between max-md:min-h-32">
//         <div className="flex size-full flex-col">
//           <h1 className="inline-flex gap-1 text-lg font-bold text-light-1">
//             <CoinDisplayer
//               amount={leaderboard.prizeDistribution.reduce(
//                 (acc, prize) => acc + prize,
//                 0,
//               )}
//               animate
//               size={"xl"}
//             />
//             <span>{leaderboard.name}</span>
//           </h1>

//           {/* <div className="mt-2 text-xs font-medium text-light-4">
//             {leaderboard.metadata?.description || config.description}
//           </div> */}
//         </div>
//         <div className="flex w-full items-center justify-between gap-1">
//           <Button
//             variant={config.button.variant}
//             className="mt-auto w-fit"
//             size={"sm"}
//             onClick={(e) => {
//               e.stopPropagation();
//               onLearnMore();
//             }}
//           >
//             {config.button.icon && config.button.icon}
//             <span className="text-xs">{config.button.text}</span>
//           </Button>
//           {/* <LBHeaderTimer
//             endDate={leaderboard.endDate}
//             showText={false}
//             textSize="sm"
//           /> */}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default EventCard;
