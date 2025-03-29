////////////////////// DEPRECATED /////////////////////

// "use client";
// import { useEffect, useRef } from "react";
// import { useRouletteContext } from "@/contexts/RouletteContext/RouletteContext";
// import { cn } from "@/lib/utils";

// export default function HeaderTimer({ startingAt }: { startingAt: any }) {
//   const timeLeftRef = useRef<HTMLParagraphElement>(null);
//   const roundStateMessage = useRef<HTMLParagraphElement>(null);

//   const bgElementRef = useRef<HTMLDivElement>(null);

//   // const { startingAt } = useRouletteContext();

//   console.log("HeaderTimer");

//   useEffect(() => {
//     const updateCountdown = () => {
//       const diff = startingAt - Date.now();
//       const diffInSeconds = (diff / 1000).toFixed(2);

//       if (timeLeftRef.current) {
//         timeLeftRef.current.textContent = diff > 0 ? `${diffInSeconds}s` : null;
//       }

//       if (roundStateMessage.current) {
//         roundStateMessage.current.textContent = diff > 0 ? "Rolling in" : null;
//       }

//       // Select the div and update its boxShadow
//       if (bgElementRef.current) {
//         bgElementRef.current.style.boxShadow =
//           diff > 0
//             ? "0px 0px 20px 20px rgba(0, 0, 0, 0.8)"
//             : "0px 0px 30px 30px rgba(0, 0, 0, 0)";

//         bgElementRef.current.style.backgroundColor =
//           diff > 0
//             ? "rgba(0, 0, 0, 0.4)"
//             : "rgba(0, 0, 0, 0)";
//       }

//       if (diff > 0) {
//         requestAnimationFrame(updateCountdown)
//       }
//     };

//     updateCountdown()
//   }, [startingAt]);

//   return (
//     <div className="absolute left-0 top-0 size-full items-center justify-center">
//       <div
//         className={cn(
//           "relative flex size-full flex-col items-center justify-center gap-2",
//         )}
//       >
//         <div
//           ref={bgElementRef}
//           className="header-timer-faded-bg transition-all absolute flex items-center z-10 h-[60%] w-full bg-black/40 shadow-[0px_0px_20px_20px_rgba(0,0,0,0.8)]"
//         />

//         <p className="z-50 flex mt-[-0.5rem] items-center text-md tabular-nums text-white [text-shadow:0px_0px_5px_rgba(0,0,0,0.8)]">
//           <span ref={roundStateMessage}></span>
//         </p>
//         <p className="z-50 flex items-center text-2xl font-semibold tabular-nums text-white [text-shadow:0px_0px_5px_rgba(0,0,0,0.8)]">
//           <span ref={timeLeftRef}></span>
//         </p>
//       </div>
//     </div>
//   );
// }
