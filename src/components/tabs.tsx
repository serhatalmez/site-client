"use client";

import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

import { Button } from "./ui/button";

interface TabsProps {
  tabs: {
    name: string | React.ReactNode;
    icon?: React.ReactNode;
    content?: React.ReactNode;
    id?: string;
    onClick?: () => void;
  }[];
  buttonVariant?: "default" | "ghost" | "green" | "secondary";
  defaultIndex?: number;
  currentIndex?: number;
  containerClassName?: string;
  buttonClassName?: string;
  tabsClassName?: string;
  onTabChange?: (index: number) => void;
  showContent?: boolean;
  onClick?: () => void;
  renderContent?: (index: number) => React.ReactNode;
  disabled?: boolean;
}

const Tabs = ({
  tabs,
  defaultIndex = 0,
  currentIndex,
  onTabChange,
  containerClassName,
  buttonClassName,
  tabsClassName,
  renderContent,
  buttonVariant = "default",
  showContent = true,
  disabled = false,
}: TabsProps) => {
  const [selectedIndex, setSelectedIndex] = useState(
    currentIndex ? currentIndex : defaultIndex,
  );
  const [direction, setDirection] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (currentIndex !== undefined) {
      setSelectedIndex(currentIndex);
    }
  }, [currentIndex]);

  const handleTabChange = (index: number) => {
    setDirection(index > selectedIndex ? 1 : -1);

    if (tabs[index].onClick) {
      tabs[index].onClick();
    }
    if (onTabChange) {
      onTabChange(index);
    } else {
      setSelectedIndex(index);
    }
  };

  const slideVariants = {
    enter: () => ({
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      opacity: 1,
    },
    exit: () => ({
      zIndex: 0,
      opacity: 0,
    }),
  };

  return (
    <div className={cn("flex flex-col items-start gap-4", containerClassName)}>
      <div
        ref={containerRef}
        className={cn(
          "relative flex flex-wrap md:flex-nowrap gap-2 w-full overflow-hidden rounded-md bg-dark-1 p-1 pb-1.5",
          tabsClassName,
        )}
      >
        {tabs.map((tab, index) => (
          <Button
            key={"tab.name" + index}
            className={buttonClassName + " flex-grow"}
            onClick={() => handleTabChange(index)}
            variant={index === selectedIndex ? buttonVariant : "ghost"}
            disabled={disabled}
            data-active={index === selectedIndex}
            size="sm"
          >
            {tab.icon && (
              <span className="transition-transform duration-150 ease-in-out group-hover:scale-110">
                {tab.icon}
              </span>
            )}
            <span>{tab.name}</span>
          </Button>
        ))}
      </div>

      {showContent && (
        <div className="relative w-full overflow-hidden">
          <div className="w-full">{tabs[selectedIndex]?.content}</div>
        </div>
      )}

      {renderContent && renderContent(selectedIndex)}
    </div>
  );
};

export { Tabs };
