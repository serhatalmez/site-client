"use client";

import { useEffect, useState } from "react";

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
  isInsideModal?: boolean; // Artık kullanılmıyor ama API için bıraktım
  animatedBackgroundClassName?: string;
  containerClassName?: string;
  tabNameClassName?: string;
  buttonClassName?: string;
  tabsClassName?: string;
  onTabChange?: (index: number) => void;
  showContent?: boolean;
  renderContent?: (index: number) => React.ReactNode;
  disabled?: boolean;
  mode?: "horizontal" | "vertical" | "forced-vertical";
}

// Mode-based variants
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
  isInsideModal = false, // kullanılmıyor
  showContent = true,
  disabled = false,
  mode = "horizontal",
}: TabsProps) => {
  // State for selected tab
  const [selectedIndex, setSelectedIndex] = useState(
    currentIndex ?? defaultIndex,
  );

  // Controlled mode: keep selectedIndex in sync with currentIndex
  useEffect(() => {
    if (currentIndex !== undefined) setSelectedIndex(currentIndex);
  }, [currentIndex]);

  // Tab change handler
  const handleTabChange = (index: number) => {
    if (tabs[index].onClick) tabs[index].onClick();
    if (onTabChange) onTabChange(index);
    else setSelectedIndex(index);
  };

  const isForcedVertical = mode === "forced-vertical";
  const isVertical = mode === "vertical" || isForcedVertical;

  return (
    <div className={cn(containerVariants[mode], containerClassName)}>
      <div
        className={cn(
          "relative flex overflow-hidden rounded-xl bg-dark-2 p-1.5",
          tabListVariants[mode],
          tabsClassName,
        )}
      >
        {tabs.map((tab, index) => {
          const isSelected = selectedIndex === index;

          return (
            <button
              key={"tab.name" + index}
              className={cn(
                "flex-grow relative cursor-pointer select-none py-2 px-3 text-sm font-semibold rounded-md flex items-center justify-center gap-2 outline-none",
                "transition-colors duration-150",
                "text-light-4",
                "group",
                tabButtonVariants[mode],
                buttonClassName,
                disabled && "opacity-50 pointer-events-none",
                isSelected &&
                  cn("bg-dark-1 text-white", animatedBackgroundClassName),
                !isSelected && "hover:bg-dark-1/50 hover:text-white",
              )}
              tabIndex={disabled ? -1 : 0}
              role="tab"
              aria-selected={isSelected}
              aria-disabled={disabled}
              aria-controls={
                tab.id ? `tabpanel-${tab.id}` : `tabpanel-${index}`
              }
              id={tab.id ? `tab-${tab.id}` : `tab-${index}`}
              onClick={() => !disabled && handleTabChange(index)}
              onKeyDown={(e) => {
                if (!disabled && (e.key === "Enter" || e.key === " ")) {
                  handleTabChange(index);
                }
              }}
              type="button"
            >
              {tab.icon && (
                <tab.icon
                  className={cn(
                    "!size-4 group-hover:!text-yellow-2",
                    isSelected && "text-yellow-2",
                    tabNameClassName,
                  )}
                />
              )}
              <span
                className={cn(
                  "transition-colors duration-150",
                  "group-hover:text-white",
                  isSelected && "text-white",
                  tabNameClassName,
                )}
              >
                {tab.name}
              </span>
            </button>
          );
        })}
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
