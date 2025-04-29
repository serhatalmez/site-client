"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { twMerge } from "tailwind-merge";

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
}

const Tabs = ({
  tabs,
  defaultIndex = 0,
  currentIndex,
  onTabChange,
  containerClassName,
  buttonClassName,
  tabsClassName,
  buttonVariant = "default",
  showContent = true,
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
    setDirection(index > index ? 1 : -1);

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
    <div
      className={twMerge("flex flex-col items-start gap-4", containerClassName)}
    >
      <div
        ref={containerRef}
        className={twMerge(
          "relative flex flex-wrap gap-2 overflow-hidden rounded-md bg-dark-1 p-1 pb-1.5",
          tabsClassName,
        )}
      >
        {tabs.map((tab, index) => (
          <Button
            key={"tab.name" + index}
            className={twMerge("flex-grow", buttonClassName)}
            onClick={() => handleTabChange(index)}
            variant={index === selectedIndex ? buttonVariant : "ghost"}
            size="sm"
          >
            {tab.icon && (
              <span className="transition-transform duration-150 ease-in-out group-hover:scale-110">
                {tab.icon}
              </span>
            )}
            <span className="w-full">{tab.name}</span>
          </Button>
        ))}
      </div>

      {showContent && (
        <div className="relative w-full overflow-hidden">
          {tabs.map(
            (tab, index) =>
              index === selectedIndex && (
                <motion.div
                  key={"tab.name" + index + selectedIndex}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    opacity: { duration: 0.1 },
                  }}
                  className="w-full"
                  style={{ position: "relative" }}
                >
                  {tab.content}
                </motion.div>
              ),
          )}
        </div>
      )}
    </div>
  );
};

export { Tabs };
