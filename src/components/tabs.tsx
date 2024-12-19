"use client";
import { motion } from "framer-motion";
import { useRef, useState } from "react";

import { Button } from "./ui/button";

interface TabsProps {
  tabs: {
    name: string;
    icon?: React.ReactNode;
    content: React.ReactNode;
  }[];
  defaultIndex?: number;
}

const Tabs = ({ tabs, defaultIndex = 0 }: TabsProps) => {
  const [selectedTab, setSelectedTab] = useState(tabs[defaultIndex].name);
  const [direction, setDirection] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleTabChange = (tabName: string, index: number) => {
    const currentIndex = tabs.findIndex((tab) => tab.name === selectedTab);
    setDirection(index > currentIndex ? 1 : -1);
    setSelectedTab(tabName);
  };

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 300 : -300,
      opacity: 0,
    }),
  };

  return (
    <div className="flex w-full flex-col gap-4">
      <div
        ref={containerRef}
        className="relative grid w-full grid-cols-2 overflow-hidden rounded-md border border-gray-secondary bg-dark-secondary text-white lg:flex lg:h-12 lg:gap-2 lg:p-1"
      >
        {tabs.map((tab, index) => (
          <Button
            key={tab.name}
            className={
              "relative w-full gap-1.5 px-0 transition-all duration-150 ease-out"
            }
            onClick={() => handleTabChange(tab.name, index)}
            variant={selectedTab === tab.name ? "default" : "ghost"}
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

      <div className="relative w-full overflow-hidden">
        {tabs.map(
          (tab) =>
            tab.name === selectedTab && (
              <motion.div
                key={tab.name}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: {
                    type: "spring",
                    stiffness: 200,
                    damping: 15,
                    mass: 0.2,
                    duration: 0.1,
                  },
                  opacity: { duration: 0.2 },
                }}
                className="w-full"
                style={{ position: "relative" }}
              >
                {tab.content}
              </motion.div>
            ),
        )}
      </div>
    </div>
  );
};

export { Tabs };
