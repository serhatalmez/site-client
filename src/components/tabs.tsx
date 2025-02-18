"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { twMerge } from "tailwind-merge";

import { Button } from "./ui/button";

interface TabsProps {
  tabs: {
    name: string;
    icon?: React.ReactNode;
    content: React.ReactNode;
    onClick?: () => void;
  }[];
  defaultIndex?: number;
  currentIndex?: number;
  onTabChange?: (index: number) => void;
  showContent?: boolean;
  onClick?: () => void;
}

const Tabs = ({
  tabs,
  defaultIndex = 0,
  currentIndex,
  onTabChange,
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
    <div className="flex flex-col gap-4">
      <div
        ref={containerRef}
        className="relative flex w-full gap-2 overflow-hidden py-1"
      >
        {/* <div
          className="absolute left-0.5 top-1 h-[calc(100%-0.55rem)] rounded bg-gold-main text-black shadow-gold transition-all duration-150 ease-in-out hover:bg-gold-main/90 active:shadow-gold-reverse"
          style={{
            width: `calc(${100 / tabs.length}% - 0.75rem)`,
            translate: `calc(${selectedIndex * 100}% + ${selectedIndex * 0.75}rem + 0.15rem)`,
          }}
        /> */}

        {tabs.map((tab, index) => (
          <Button
            key={tab.name}
            className={twMerge(
              "relative z-10 h-9 gap-1.5 px-6 transition-colors duration-100 ease-out",
            )}
            onClick={() => handleTabChange(index)}
            variant={index === selectedIndex ? "default" : "ghost"}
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
          {tabs.map(
            (tab, index) =>
              index === selectedIndex && (
                <motion.div
                  key={tab.name}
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
