import React from "react";

import "@/app/crash/components/History/History.scss";
import { useCrashContext } from "@/contexts/CrashContext/CrashContext";

const CrashHistory = () => {
  // const { history } = useCrashContext();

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
      {[1, 1.1].map((entry, index) => (
        <div className={"roll"} key={`entry${index}`}>
          <span className={`${getColor(entry)}-bet`}>x{entry.toFixed(2)}</span>
          {/* <FontAwesomeIcon
            icon={entry >= 2 ? faCaretUp : faCaretDown}
            className={`${getColor(entry)}-bet`}
          /> */}
        </div>
      ))}
    </div>
  );
};

export default CrashHistory;
