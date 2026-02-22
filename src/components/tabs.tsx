"use client";

import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";
import useMeasure from "react-use-measure";
import { TransitionPanel } from "./transition-panel";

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
  containerClassName?: string;
  tabNameClassName?: string;
  buttonClassName?: string;
  tabsClassName?: string;
  onTabChange?: (index: number) => void;
  showContent?: boolean;
  renderContent?: (index: number) => React.ReactNode;
  disabled?: boolean;
  mode?: "horizontal" | "vertical" | "forced-vertical";
  variant?: "default" | "dark" | "gray";
  selectedButtonClassName?: string;
  additionalContent?: React.ReactNode;
  contentClassName?: string;
}

// Mode-based variants
const containerVariants = {
  horizontal: "flex flex-col items-start gap-4",
  vertical: "flex flex-col items-start gap-4 md:flex-row",
  "forced-vertical": "flex flex-row items-start gap-4 w-full",
};

const tabListVariants = {
  horizontal: "flex-wrap md:flex-nowrap gap-1 w-full",
  vertical:
    "flex-wrap gap-1 w-full pb-1.5 md:flex-col md:min-w-[185px] md:w-auto",
  "forced-vertical": "flex-col gap-1 min-w-[160px] w-auto",
};

const tabVariants = {
  default: {
    tabList: "bg-dark-1 text-black",
    tabButton: "hover:bg-[#30393D] hover:text-[#A4B1CE] text-light-2",
    selectedTabButton: "bg-light-1 text-black",
  },
  gray: {
    tabList: "bg-dark-2 text-black",
    tabButton: "hover:bg-[#30393D] hover:text-[#A4B1CE] text-light-3",
    selectedTabButton: "bg-light-1 text-black",
  },
  dark: {
    tabList: "bg-dark-2",
    tabButton: "hover:bg-[#30393D] hover:text-[#A4B1CE] text-light-4",
    selectedTabButton: "bg-dark-1 text-light-2 ",
  },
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
  isInsideModal = false, // kullanılmıyor
  showContent = true,
  disabled = false,
  mode = "horizontal",
  variant = "default",
  selectedButtonClassName,
  additionalContent,
  contentClassName,
}: TabsProps) => {
  // State for selected tab
  const [selectedIndex, setSelectedIndex] = useState(
    currentIndex ?? defaultIndex,
  );
  const [ref, bounds] = useMeasure();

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
          "relative flex overflow-hidden rounded-[10px] gap-1 p-1",
          tabListVariants[mode],
          tabsClassName,
          tabVariants[variant].tabList,
        )}
      >
        {tabs.map((tab, index) => {
          const isSelected = selectedIndex === index;

          return (
            <button
              key={"tab.name" + index}
              className={cn(
                "flex-grow relative cursor-pointer select-none h-10 p-3 font-semibold rounded-lg flex items-center justify-center gap-2 outline-none",
                "transition-colors duration-150",
                "text-black",
                "group",
                tabButtonVariants[mode],
                buttonClassName,
                disabled && "opacity-50 pointer-events-none",
                isSelected && tabVariants[variant].selectedTabButton,
                !isSelected && tabVariants[variant].tabButton,
                isSelected && selectedButtonClassName,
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
                <tab.icon className={cn("!size-4", tabNameClassName)} />
              )}
              <span
                className={cn(
                  "transition-colors text-xs duration-150",
                  tabNameClassName,
                )}
              >
                {tab.name}
              </span>
            </button>
          );
        })}
      </div>
      {additionalContent}
      {showContent && (
        <div
          className={cn(
            isVertical ? "flex-1 w-full" : "relative w-full overflow-hidden",
            contentClassName,
          )}
        >
          <TransitionPanel
            activeIndex={selectedIndex}
            aria-labelledby={
              tabs[selectedIndex]?.id
                ? `tab-${tabs[selectedIndex]?.id}`
                : `tab-${selectedIndex}`
            }
            // transition={{ duration: 0.2, ease: "easeInOut" }}
            // variants={{
            //   enter: {
            //     opacity: 0,
            //     filter: "blur(4px)",
            //     position: "initial",
            //   },
            //   center: {
            //     opacity: 1,
            //     filter: "blur(0px)",
            //   },
            //   exit: {
            //     opacity: 0,
            //     filter: "blur(4px)",
            //   },
            // }}
          >
            {tabs.map((tab, index) => (
              <div key={index} className={cn("w-full")} ref={ref}>
                {tab.content}
              </div>
            ))}
          </TransitionPanel>
          {/* <div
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
          </div> */}
        </div>
      )}

      {renderContent && renderContent(selectedIndex)}
    </div>
  );
};

export { Tabs };

