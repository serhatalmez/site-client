import { memo, useMemo } from "react";
import React from "react";

import Arrow from "@/icons/arrow.svg";
import { cn } from "@/lib/utils";

// Constants for better maintainability
const VARIANT_COLORS = {
  default: "#FFF",
  group: "#71E42A",
  team: "#FF4D4D",
  normal: "#FFF",
} as const;

const ARROW_BASE_CLASSES =
  "absolute px-2 flex items-center justify-between [&>svg]:h-auto [&>svg]:!size-4 [&>svg]:text-[var(--spinner-selector-color)] ";

interface SpinnerOverlayProps {
  variant?: "default" | "group" | "team" | "normal";
  vertical?: boolean;
  overlay?: React.ReactNode;
  children?: React.ReactNode;
  twoRows?: boolean;
  isSpinning: boolean;
  className?: string;
  hideSeparators?: boolean;
}

export const SpinnerOverlay = memo<SpinnerOverlayProps>(
  ({
    overlay,
    children,
    twoRows = false,
    variant = "default",
    vertical = false,
    isSpinning,
    hideSeparators,
    className,
  }) => {
    const selectorColor = useMemo(() => VARIANT_COLORS[variant], [variant]);

    // Memoize class strings for better performance
    const containerClasses = useMemo(
      () =>
        cn(
          "relative w-full overflow-hidden rounded-lg border-2 border-dark-2 bg-dark-2 transition-all duration-300 ease-in-out",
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
          "relative flex size-full items-center justify-center !overflow-hidden max-md:grid max-md:grid-cols-4 min-h-[350px] transition-height duration-300 ease-in-out",
          "flex-row",
          twoRows && "grid !grid-cols-3",
        ),
      [],
    );

    // Create children with dividers
    const childrenWithDividers = useMemo(() => {
      if (!children) return null;

      const childArray = React.Children.toArray(children);
      const result: React.ReactNode[] = [];

      childArray.forEach((child, index) => {
        result.push(child);

        // Add divider after each child except the last one
        if (index < childArray.length - 1) {
          if (twoRows) {
            // For grid layout, add vertical dividers at specific positions
            const isLastInRow = (index + 1) % 3 === 0;
            if (!isLastInRow) {
              result.push(
                <div
                  key={`divider-${index}`}
                  className={cn(
                    "absolute w-px h-full bg-gradient-to-t from-transparent via-dark-1 to-transparent z-50",
                    hideSeparators && "hidden",
                  )}
                  style={{
                    left: `${((index + 1) % 3) * (100 / 3)}%`,
                    top: index < 3 ? "0" : "50%",
                    height: "50%",
                  }}
                />,
              );
            }
          } else {
            // For flex layout, add vertical dividers between items
            // result.push(
            //   <div
            //     key={`divider-${index}`}
            //     className={cn(
            //       "w-px h-full bg-gradient-to-t from-transparent via-dark-1 to-transparent flex-shrink-0",
            //       hideSeparators && "hidden",
            //     )}
            //   />,
            // );
          }
        }
      });

      return result;
    }, [children, twoRows, hideSeparators]);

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
              <Arrow
                className={
                  !vertical ? "z-[999] rotate-180" : "z-[999] rotate-90"
                }
              />
              <Arrow
                className={
                  !vertical ? "z-[999] -rotate-90" : "z-[999] -rotate-90"
                }
              />
            </span>
          </div>
        )}

        <div className={cn(contentClasses, "z-40")}>
          {twoRows ? (
            <>
              {childrenWithDividers}
              {/* Horizontal divider for two rows */}
              <div
                className={cn(
                  "absolute left-0 top-1/2 w-full h-px bg-gradient-to-r from-transparent via-dark-1 to-transparent  z-50 -translate-y-1/2",
                  hideSeparators && "hidden",
                )}
              />
            </>
          ) : (
            childrenWithDividers
          )}

          <div className={cn("absolute inset-0")}>{overlay}</div>
        </div>
      </div>
    );
  },
);

SpinnerOverlay.displayName = "SpinnerOverlay";
