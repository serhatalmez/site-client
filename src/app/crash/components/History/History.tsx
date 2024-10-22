"use client";

import React, { useEffect } from "react";
import "@/app/crash/components/History/History.scss";
import { useCrashContext } from "@/contexts/CrashContext/CrashContext";
import { useAppContext } from "@/contexts/AppContext";

const CrashHistory = () => {
  const { history } = useCrashContext();
  const { isMobile } = useAppContext();
  useEffect(() => {
    console.log(history);
  }, [history]);

  const getColor = (multiplier: number): string => {
    if (multiplier >= 1 && multiplier <= 1.99) {
      return "red";
    } else if (multiplier >= 2 && multiplier < 5) {
      return "green";
    } else {
      return "primary";
    }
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
        <div className={"roll"} key={`entry${index}`}>
          <span className={`${getColor(entry)}-bet`}>x{entry.toFixed(2)}</span>
        </div>
      ))}
    </div>
  );
};

export { CrashHistory };
