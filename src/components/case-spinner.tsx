import { useMemo } from "react";

import Arrow from "@/icons/arrow.svg";
import BattleDivider from "@/icons/battle_divider.svg";
import { cn } from "@/lib/utils";

const HUD_COLORS = {
  default: {
    container: `bg-[linear-gradient(90deg,_#71E42A_0px,_transparent_50px,_transparent_calc(100%-50px),_#71E42A_100%)] 
        md:bg-[linear-gradient(90deg,_#71E42A_0px,_transparent_150px,_transparent_calc(100%-150px),_#71E42A_100%)]`,
    selector: "text-green-2",
  },
  group: {
    container: `bg-[linear-gradient(90deg,_#71E42A_0px,_transparent_50px,_transparent_calc(100%-50px),_#71E42A_100%)] 
        md:bg-[linear-gradient(90deg,_#71E42A_0px,_transparent_150px,_transparent_calc(100%-150px),_#71E42A_100%)]`,
    selector: "text-green-2",
  },
  team: {
    container: `
        bg-[linear-gradient(90deg,_#FF4D4D_0px,_transparent_50px,_transparent_calc(100%-50px),_#FF4D4D_100%)] 
        md:bg-[linear-gradient(90deg,_#FF4D4D_0px,_transparent_150px,_transparent_calc(100%-150px),_#FF4D4D_100%)]
        `,
    selector: "text-[#FF4D4D]",
  },
  normal: {
    container: `
        bg-[linear-gradient(90deg,_#E4A50C_0px,_transparent_50px,_transparent_calc(100%-50px),_#E4A50C_100%)] 
        md:bg-[linear-gradient(90deg,_#E4A50C_0px,_transparent_150px,_transparent_calc(100%-150px),_#E4A50C_100%)]
       `,
    selector: "text-[#E4A50C]",
  },
};

interface SpinnerProps {
  isSpinning?: boolean;
  showSeparate?: boolean;
  variant?: "default" | "group" | "team" | "normal";
  overlay?: React.ReactNode;
  children?: React.ReactNode;
  isLoading?: boolean;
  twoRows?: boolean;
}

export const CaseSpinner = ({
  isSpinning,
  showSeparate = false,
  overlay,
  children,
  twoRows = false,
  variant = "default",
  isLoading = false,
}: SpinnerProps) => {
  const colors = useMemo(() => {
    return HUD_COLORS[variant];
  }, [variant]);

  return (
    <div
      className={cn(
        "flex w-full md:h-[370px] h-[290px] items-center justify-center relative",
        twoRows && "!h-[500px] md:!h-[600px]",
      )}
    >
      {isSpinning && (
        <>
          {(showSeparate && twoRows && (
            <>
              <BattleDivider
                className="absolute top-0 z-30 flex h-1/2 w-[24px] flex-col items-center justify-center"
                style={{
                  left: `33%`,
                  transform: "translateX(-0%)",
                }}
              />
              <BattleDivider
                className="absolute top-0 z-30 flex h-1/2 w-[24px] flex-col items-center justify-center"
                style={{
                  left: `66%`,
                  transform: "translateX(-0%)",
                }}
              />
              <BattleDivider
                className="absolute bottom-0 z-30 flex h-1/2 w-[24px] flex-col items-center justify-center"
                style={{
                  left: `33%`,
                  transform: "translateX(-0%)",
                }}
              />
              <BattleDivider
                className="absolute bottom-0 z-30 flex h-1/2 w-[24px] flex-col items-center justify-center"
                style={{
                  left: `66%`,
                  transform: "translateX(-0%)",
                }}
              />
              <Arrow
                className={cn(
                  "absolute -left-3 z-[12] h-auto w-6 top-3/4 -translate-y-3/4",
                  colors.selector,
                )}
              />
              <Arrow
                className={cn(
                  "absolute -right-3 z-[12] h-auto w-6 rotate-180 top-3/4 -translate-y-3/4",
                  colors.selector,
                )}
              />

              <Arrow
                className={cn(
                  "absolute -left-3 z-[12] top-1/4 h-auto w-6 -mt-2  -translate-y-1/4",
                  colors.selector,
                )}
              />
              <Arrow
                className={cn(
                  "absolute -right-3 z-[12] top-1/4 h-auto w-6 -mt-2  rotate-180 -translate-y-1/4",
                  colors.selector,
                )}
              />
            </>
          )) || (
            <>
              <Arrow
                className={cn(
                  "absolute -left-3 z-[12] h-auto w-6",
                  colors.selector,
                )}
              />
              <Arrow
                className={cn(
                  "absolute -right-3 z-[12] h-auto w-6 rotate-180",
                  colors.selector,
                )}
              />
            </>
          )}
        </>
      )}

      <div
        className={cn(
          "relative flex size-full items-center justify-center overflow-hidden md:w-full !flex-row",
          twoRows && "grid grid-cols-3",
          // showSeparate && "py-2",
          "flex-col size-full bg-dark-3 border border-dark-1 rounded-lg",
        )}
      >
        {children}
      </div>

      {overlay}
    </div>
  );
};
