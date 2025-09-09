import { useMemo } from "react";

import Arrow from "@/icons/arrow.svg";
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
  children?: React.ReactNode;
}

export const CaseSpinner = ({
  isSpinning,

  children,
  variant = "default",
}: SpinnerProps) => {
  const colors = useMemo(() => {
    return HUD_COLORS[variant];
  }, [variant]);

  return (
    <div
      className={
        "relative flex h-[290px] w-full items-center justify-center md:h-[350px]"
      }
    >
      {isSpinning && (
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

      <div
        className={
          "relative flex size-full flex-row items-center justify-center overflow-hidden rounded-lg border-2 border-light-5 md:w-full"
        }
        style={{
          background:
            "linear-gradient(180deg, #181A22 0%, #1E2231 50%, #181A22 100%)",
        }}
      >
        {children}
      </div>
    </div>
  );
};
