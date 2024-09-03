"use client";

import React, { useEffect } from "react";
import "@/app/crash/components/History/History.scss";
import { useCrashContext } from "@/contexts/CrashContext/CrashContext";

const CrashHistory = () => {
  const { history } = useCrashContext();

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

  return (
    <div className="scoped-class-pages-games-crash-history">
      {[...history].reverse().map((entry, index) => (
        <div className={"roll"} key={`entry${index}`}>
          <span className={`${getColor(entry)}-bet`}>x{entry.toFixed(2)}</span>
        </div>
      ))}
    </div>
  );
};

export { CrashHistory };
