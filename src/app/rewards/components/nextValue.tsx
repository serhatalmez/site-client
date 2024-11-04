import React from "react";

const NextClaimValue = ({ value = "25,421" }) => {
  return (
    <div className="absolute left-[1169.5px] top-[82.46px] isolate flex h-[69px] w-[198px] flex-col items-center gap-1.5">
      <div className="flex h-full w-full flex-col items-center gap-4">
        <div className="flex h-6 w-36 flex-col items-center">
          <span className="text-center text-lg leading-6 text-white">
            Next Claim Value
          </span>
        </div>

        <div className="flex flex-row items-center gap-2">
          <div className="relative h-[30px] w-[30px]">
            <div className="absolute h-full w-full rounded-full bg-gradient-to-b from-[#F8D07C] to-[#F7C969]">
              <div className="absolute left-[11.4%] top-[13.4%] h-[77%] w-[77%] rounded-full bg-gradient-to-b from-[#F5BD47] to-[#F8D07C]" />
            </div>
          </div>

          <div className="relative">
            <span className="text-center text-2xl font-bold leading-8 text-[#F5BE39]">
              {value}
            </span>
            <div className="absolute top-[11.34px] h-1 w-[70.75px] bg-white opacity-80 mix-blend-plus-lighter blur-lg" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default NextClaimValue;
