"use client";

import "@/app/crash/components/History/History.scss";

import React from "react";

import { useAppContext } from "@/contexts/AppContext";
import { useCrashContext } from "@/contexts/CrashContext/CrashContext";

const CrashHistory = () => {
  const { history } = useCrashContext();
  const { isMobile } = useAppContext();

  const getColor = (multiplier: number): string => {
    if (multiplier >= 1 && multiplier <= 1.99) {
      return "red";
    }
    if (multiplier >= 2 && multiplier < 5) {
      return "green";
    }
    return "primary";
  };

  let newHistory = [...history];
  if (isMobile) {
    if (history.length > 5) {
      // select first 5 elements
      newHistory = history.slice(0, 5);
    }
  }

  return (
    <div className="scoped-class-pages-games-crash-history">
      {[...newHistory].reverse().map((entry, index) => (
        <div className="roll" key={`entry-${index.toString()}`}>
          <span className={`${getColor(entry)}-bet`}>x{entry.toFixed(2)}</span>
        </div>
      ))}
    </div>
  );
};

export { CrashHistory };
