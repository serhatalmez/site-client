import React from "react";

const InfoDivider = () => {
  return (
    <div className="relative mx-auto mt-12 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="flex h-[38px] w-full max-w-[1463px] items-center justify-center rounded-lg bg-gradient-to-r from-[rgba(10,10,10,0.85)] to-[rgba(8,8,8,0.85)] backdrop-blur-[8.45px]">
        <p className="relative z-10 text-center text-xs text-white sm:text-sm">
          Climb up our <span className="text-yellow-400">CSGOLD VIP Ranks</span>{" "}
          & increase your <span className="text-yellow-400">VIP Benefits</span>
        </p>
      </div>
    </div>
  );
};

export default InfoDivider;
