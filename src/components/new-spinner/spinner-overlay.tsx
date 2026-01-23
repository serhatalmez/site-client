import { memo, useMemo } from "react";

import Arrow from "@/icons/arrow.svg";
import { cn } from "@/lib/utils";

// Constants for better maintainability
const VARIANT_COLORS = {
  default: "#71E42A",
  group: "#71E42A",
  team: "#FF4D4D",
  normal: "#E4A50C",
} as const;

const ARROW_BASE_CLASSES =
  "absolute flex items-center justify-between [&>svg]:h-auto [&>svg]:!size-[24px] [&>svg]:text-[var(--spinner-selector-color)] ";

interface SpinnerOverlayProps {
  variant?: "default" | "group" | "team" | "normal";
  vertical?: boolean;
  overlay?: React.ReactNode;
  children?: React.ReactNode;
  twoRows?: boolean;
  isSpinning: boolean;
  className?: string;
}

export const SpinnerOverlay = memo<SpinnerOverlayProps>(
  ({
    overlay,
    children,
    twoRows = false,
    variant = "default",
    vertical = false,
    isSpinning,
    className,
  }) => {
    const selectorColor = useMemo(() => VARIANT_COLORS[variant], [variant]);

    // Memoize class strings for better performance
    const containerClasses = useMemo(
      () =>
        cn(
          "relative h-[500px] w-full overflow-hidden rounded-lg border-2 border-dark-2 bg-dark-2 md:h-[430px] transition-all duration-300 ease-in-out",
          twoRows && "h-[400px] md:h-[500px]",
          twoRows && isSpinning && "!h-[500px] md:!h-[600px]",
          className,
        ),
      [twoRows, isSpinning, className],
    );

    const arrowContainerClasses = useMemo(
      () =>
        cn(
          ARROW_BASE_CLASSES,
          !vertical ? "h-full w-full flex-col" : "w-full h-full flex-row",
        ),
      [vertical],
    );

    const contentClasses = useMemo(
      () =>
        cn(
          "relative flex size-full items-center justify-center !overflow-hidden max-md:grid max-md:grid-cols-2",
          "flex-row",
          twoRows && "grid grid-cols-3",
        ),
      [],
    );

    return (
      <div
        style={
          { "--spinner-selector-color": selectorColor } as React.CSSProperties
        }
        className={containerClasses}
      >
        {twoRows ? (
          <div
            className={cn(
              !isSpinning && "opacity-0",
              "pointer-events-none absolute inset-0",
            )}
          >
            <Arrow
              className={cn(
                "absolute left-0 top-[25%] -translate-y-1/2 z-[999] -rotate-90 h-auto !size-[24px] text-[var(--spinner-selector-color)]",
              )}
            />
            <Arrow
              className={cn(
                "absolute left-0 top-[75%] -translate-y-1/2 z-[999] -rotate-90 h-auto !size-[24px] text-[var(--spinner-selector-color)]",
              )}
            />
            <Arrow
              className={cn(
                "absolute right-0 top-[25%] -translate-y-1/2 z-[999] rotate-90 h-auto !size-[24px] text-[var(--spinner-selector-color)]",
              )}
            />
            <Arrow
              className={cn(
                "absolute right-0 top-[75%] -translate-y-1/2 z-[999] rotate-90 h-auto !size-[24px] text-[var(--spinner-selector-color)]",
              )}
            />
          </div>
        ) : (
          <div className={cn(!isSpinning && "opacity-0", "absolute size-full")}>
            <span className={arrowContainerClasses}>
              <Arrow className={!vertical ? "z-[999] rotate-90" : "z-[999]"} />
              <Arrow
                className={
                  !vertical ? "z-[999] -rotate-90" : "z-[999] -rotate-180"
                }
              />
            </span>
          </div>
        )}

        <div className={cn(contentClasses, "z-40")}>
          {children}

          <div className={cn("absolute inset-0")}>{overlay}</div>
        </div>
      </div>
    );
  },
);

SpinnerOverlay.displayName = "SpinnerOverlay";
