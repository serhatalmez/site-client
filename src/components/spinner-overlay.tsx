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
  "absolute flex items-center p-1 justify-between [&>svg]:h-auto [&>svg]:!size-[24px] [&>svg]:text-[var(--spinner-selector-color)] ";

interface SpinnerOverlayProps {
  variant?: "default" | "group" | "team" | "normal";
  vertical?: boolean;
  overlay?: React.ReactNode;
  children?: React.ReactNode;
  twoRows?: boolean;

  className?: string;
}

export const SpinnerOverlay = memo<SpinnerOverlayProps>(
  ({
    overlay,
    children,
    twoRows = false,
    variant = "default",
    vertical = false,
    className,
  }) => {
    const selectorColor = useMemo(() => VARIANT_COLORS[variant], [variant]);

    // Memoize class strings for better performance
    const containerClasses = useMemo(
      () =>
        cn(
          "relative h-[290px] overflow-hidden rounded-xl border border-dark-1 bg-dark-3 md:h-[400px]",
          twoRows && "!h-[500px] md:!h-[600px]",
          className,
        ),
      [twoRows, className],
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
          "relative flex size-full items-center justify-center !overflow-hidden",

          "flex-col",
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
          <div className="pointer-events-none absolute inset-0">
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
          <div className={"absolutessize-full"}>
            <span className={arrowContainerClasses}>
              <Arrow className={!vertical ? "z-[999]" : "z-[999] -rotate-90"} />
              <Arrow
                className={
                  !vertical ? "z-[999] rotate-180" : "z-[999] rotate-90"
                }
              />
            </span>
          </div>
        )}
        <div className={cn(contentClasses, "z-20")}>{children}</div>
        <div className={cn("absolute inset-0 z-30 pointer-events-none")}>
          {overlay}
        </div>
      </div>
    );
  },
);

SpinnerOverlay.displayName = "SpinnerOverlay";
