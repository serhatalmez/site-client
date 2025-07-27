import { Loader2 } from "lucide-react";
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
  showArrows?: boolean;
  variant?: "default" | "group" | "team" | "normal";
  overlay?: React.ReactNode;
  children?: React.ReactNode;
  isLoading?: boolean;
}

export const CaseSpinner = ({
  showArrows,
  overlay,
  children,
  variant = "default",
  isLoading = false,
}: SpinnerProps) => {
  const colors = useMemo(() => {
    return HUD_COLORS[variant];
  }, [variant]);

  return (
    <div
      className={cn(
        "flex w-full md:h-[370px] h-[290px] items-center justify-center rounded-2xl p-[2px] relative",
        colors.container,
      )}
    >
      {showArrows && (
        <>
          <Arrow className="absolute left-[-14px] z-[11] h-auto w-12 text-dark-4" />
          <Arrow className="absolute right-[-14px] z-[11] h-auto w-12 rotate-180 text-dark-4" />
          <Arrow
            className={cn(
              "absolute -left-[11px] z-[12] h-auto w-8",
              colors.selector,
            )}
          />
          <Arrow
            className={cn(
              "absolute -right-[11px] z-[12] h-auto w-8 rotate-180",
              colors.selector,
            )}
          />
        </>
      )}
      {isLoading && (
        <div className="absolute left-0 top-0 z-[100] flex size-full flex-col items-center justify-center gap-3 rounded-2xl bg-dark-4/80">
          <Loader2 className="size-12 animate-spin text-yellow-2" />
          <p className="text-lg font-semibold text-white">
            Syncing with next round...
          </p>
        </div>
      )}

      <div className="size-full h-full min-h-[290px] rounded-2xl bg-dark-4 bg-clip-content md:min-h-[370px]">
        <div
          className={
            "relative z-10 flex size-full flex-wrap items-center justify-center p-2"
          }
        >
          <div
            className="absolute top-[40%] z-10 h-px w-full -translate-y-1/2 md:top-1/2"
            id="csg-spinner-center-marker"
          />

          <div className="relative flex size-full items-center justify-center overflow-hidden rounded-2xl border-2 border-light-5/50 bg-[linear-gradient(0deg,rgba(25,27,35,1)_0%,rgba(48,48,62,1)_50%,rgba(25,27,35,1)_100%)] md:w-full md:flex-row">
            {children}
          </div>
        </div>
      </div>
      {overlay}
    </div>
  );
};
