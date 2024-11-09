import React from "react";

import { Box } from "@/components/Box";

const InfoDivider = () => {
  return (
    <div className="relative mt-12 w-full font-semibold">
      <Box className="flex size-full items-center justify-center py-2">
        <p className="relative z-10 text-center text-xs text-white sm:text-sm">
          Climb up our <span className="text-yellow-400">CSGOLD VIP Ranks</span>{" "}
          & increase your <span className="text-yellow-400">VIP Benefits</span>
        </p>
      </Box>
    </div>
  );
};

export default InfoDivider;
