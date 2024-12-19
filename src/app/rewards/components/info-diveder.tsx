import React from "react";

import { Box } from "@/components/box";

const InfoDivider = () => {
  return (
    <div className="relative mt-12 w-full  font-semibold">
      <Box className="flex size-full items-center justify-center border-gray-secondary bg-gray-main py-2">
        <p className="relative z-10 text-center text-xs text-white sm:text-sm">
          Climb up our <span className="text-gold-main">CSGOLD VIP Ranks</span>{" "}
          & increase your <span className="text-gold-main">VIP Benefits</span>
        </p>
      </Box>
    </div>
  );
};

export default InfoDivider;
