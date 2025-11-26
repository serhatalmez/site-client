"use client";

import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

interface TabItem {
  name: string | React.ReactNode;
  icon?: React.ElementType;
  content?: React.ReactNode;
  id?: string;
  onClick?: () => void;
}

interface TabsProps {
  tabs: TabItem[];
  defaultIndex?: number;
  currentIndex?: number;
  isInsideModal?: boolean;
  animatedBackgroundClassName?: string;
  containerClassName?: string;
  tabNameClassName?: string;
  buttonClassName?: string;
  tabsClassName?: string;
  onTabChange?: (index: number) => void;
  showContent?: boolean;
  renderContent?: (index: number) => React.ReactNode;
  disabled?: boolean;
  mode?: "horizontal" | "vertical" | "forced-vertical"; // "horizontal" (default), "vertical" (desktop only), "forced-vertical" (always vertical)
}

// Mode-based variants outside the component for performance and clarity
const containerVariants = {
  horizontal: "flex flex-col items-start gap-4",
  vertical: "flex flex-col items-start gap-4 md:flex-row",
  "forced-vertical": "flex flex-row items-start gap-4 w-full",
};

const tabListVariants = {
  horizontal: "flex-wrap md:flex-nowrap gap-2 w-full",
  vertical:
    "flex-wrap gap-2 w-full pb-1.5 md:flex-col md:min-w-[185px] md:w-auto",
  "forced-vertical": "flex-col gap-2 min-w-[160px] w-auto",
};

const tabButtonVariants = {
  horizontal: "",
  vertical: "md:min-w-[120px] md:justify-start",
  "forced-vertical": "min-w-[120px] text-left justify-start",
};

const Tabs = ({
  tabs,
  defaultIndex = 0,
  currentIndex,
  onTabChange,
  containerClassName,
  buttonClassName,
  tabsClassName,
  renderContent,
  tabNameClassName,
  animatedBackgroundClassName,
  isInsideModal = false,
  showContent = true,
  disabled = false,
  mode = "horizontal",
}: TabsProps) => {
  // State for selected tab
  const [selectedIndex, setSelectedIndex] = useState(
    currentIndex ?? defaultIndex,
  );
  // Refs for container and tab elements
  const containerRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLDivElement | null)[]>([]);
  // State for tab positions (for animated background)
  const [tabRects, setTabRects] = useState<
    { left: number; top: number; width: number; height: number }[]
  >([]);

  // Controlled mode: keep selectedIndex in sync with currentIndex
  useEffect(() => {
    if (currentIndex !== undefined) setSelectedIndex(currentIndex);
  }, [currentIndex]);

  // Helper to recalculate tab positions for animated background
  const recalculateTabRects = () => {
    if (!containerRef.current) return;
    setTabRects(
      tabRefs.current.map((btn) => {
        if (!btn || !containerRef.current)
          return { left: 0, top: 0, width: 0, height: 0 };

        // Use offsetLeft/offsetTop instead of getBoundingClientRect for better transform handling
        const left = btn.offsetLeft;
        const top = btn.offsetTop;
        const width = btn.offsetWidth;
        const height = btn.offsetHeight;

        return { left, top, width, height };
      }),
    );
  };

  // Calculate tab positions for animated background on mount, tab change, and window resize
  useEffect(() => {
    if (isInsideModal) {
      const timeouts = [50, 150, 300, 500];
      timeouts.forEach((delay) => {
        setTimeout(() => {
          requestAnimationFrame(recalculateTabRects);
        }, delay);
      });
    } else {
      recalculateTabRects();
    }

    window.addEventListener("resize", recalculateTabRects);

    return () => {
      window.removeEventListener("resize", recalculateTabRects);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tabs.length, selectedIndex]);

  // Tab change handler
  const handleTabChange = (index: number) => {
    if (tabs[index].onClick) tabs[index].onClick();
    if (onTabChange) onTabChange(index);
    else setSelectedIndex(index);
  };

  // Orientation logic
  const isForcedVertical = mode === "forced-vertical";
  const isVertical = mode === "vertical" || isForcedVertical;

  return (
    <div className={cn(containerVariants[mode], containerClassName)}>
      <div
        ref={containerRef}
        className={cn(
          "relative flex overflow-hidden rounded-xl bg-dark-2 p-1.5",
          tabListVariants[mode],
          tabsClassName,
        )}
        style={{ position: "relative" }}
      >
        {/* Animated background */}

        <div
          className={cn(
            "absolute z-0 rounded-md bg-dark-1 transition-all duration-150 origin-top-right",
            animatedBackgroundClassName,
          )}
          style={{
            transitionTimingFunction: "cubic-bezier(0.77, 0, 0.175, 1)",
            left: tabRects[selectedIndex]?.left ?? 0,
            top: tabRects[selectedIndex]?.top ?? 0,
            width: tabRects[selectedIndex]?.width ?? 0,
            height: tabRects[selectedIndex]?.height ?? 0,
          }}
        />

        {tabs.map((tab, index) => (
          <div
            key={"tab.name" + index}
            ref={(el) => {
              tabRefs.current[index] = el;
            }}
            className={cn(
              "flex-grow z-10 text-light-4 *:transition-all *:ease-in-out *:duration-200 relative cursor-pointer group select-none py-2 px-3 text-sm font-semibold rounded-md transition-colors duration-150 flex items-center justify-center gap-2",
              tabButtonVariants[mode],
              buttonClassName,
              disabled && "opacity-50 pointer-events-none",
            )}
            tabIndex={disabled ? -1 : 0}
            role="tab"
            aria-selected={selectedIndex === index}
            aria-disabled={disabled}
            aria-controls={tab.id ? `tabpanel-${tab.id}` : `tabpanel-${index}`}
            id={tab.id ? `tab-${tab.id}` : `tab-${index}`}
            onClick={() => !disabled && handleTabChange(index)}
            onKeyDown={(e) => {
              if (!disabled && (e.key === "Enter" || e.key === " ")) {
                handleTabChange(index);
              }
            }}
          >
            {tab.icon && (
              <tab.icon
                className={cn(
                  "!size-4 group-hover:!text-yellow-2 group-aria-[selected=true]:text-yellow-2",
                  tabNameClassName,
                )}
              />
            )}
            <span
              className={cn(
                "group-hover:text-white group-aria-[selected=true]:text-white",
                tabNameClassName,
              )}
            >
              {tab.name}
            </span>
          </div>
        ))}
      </div>

      {showContent && (
        <div
          className={cn(
            isVertical ? "flex-1 w-full" : "relative w-full overflow-hidden",
          )}
        >
          <div
            className="w-full"
            id={
              tabs[selectedIndex]?.id
                ? `tabpanel-${tabs[selectedIndex]?.id}`
                : `tabpanel-${selectedIndex}`
            }
            role="tabpanel"
            aria-labelledby={
              tabs[selectedIndex]?.id
                ? `tab-${tabs[selectedIndex]?.id}`
                : `tab-${selectedIndex}`
            }
          >
            {tabs[selectedIndex]?.content}
          </div>
        </div>
      )}

      {renderContent && renderContent(selectedIndex)}
    </div>
  );
};

export { Tabs };
