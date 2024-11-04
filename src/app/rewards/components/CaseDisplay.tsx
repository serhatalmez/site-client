import React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";

interface CaseDisplayProps {
  selectedRank: string;
  currentRank: string;
  handleViewRankCase: () => void;
  isSelectedRankHigher: (selectedRank: string, currentRank: string) => boolean;
}

const CaseDisplay: React.FC<CaseDisplayProps> = ({
  selectedRank,
  currentRank,
  handleViewRankCase,
  isSelectedRankHigher,
}) => {
  return (
    <div className="relative mt-4 flex min-h-[300px] w-full flex-col overflow-hidden rounded-xl bg-[#0A0A0A]/85 p-4 backdrop-blur-lg sm:mt-6 sm:p-6 md:mt-8 md:min-h-[250px] lg:mt-10 lg:flex-row lg:items-center lg:p-8">
      <div className="absolute left-[-10%] top-[30%] h-[150px] w-[150px] rounded-full bg-[#F5BE39] opacity-30 blur-[100px] sm:h-[180px] sm:w-[180px] md:left-[-64px] md:top-[89px] md:h-[198px] md:w-[198px] md:blur-[128px]" />
      <div className="absolute left-[10%] top-[35%] h-[60px] w-[60px] rounded-full bg-[#F5BE39] opacity-40 blur-[40px] sm:h-[75px] sm:w-[75px] md:left-[36px] md:top-[105px] md:h-[87px] md:w-[87px] md:blur-[51px]" />
      <div className="absolute left-[40%] top-[15%] h-[60px] w-[60px] rounded-full bg-[#F5BE39] opacity-40 blur-[40px] sm:h-[75px] sm:w-[75px] md:left-[151px] md:top-[35px] md:h-[87px] md:w-[87px] md:blur-[51px]" />

      <div className="relative z-10 flex w-full flex-col lg:flex-row lg:items-center">
        <div className="flex shrink-0 justify-center px-2 sm:px-4 lg:justify-start lg:px-0">
          <Image
            src={`https://s3.us-east-1.amazonaws.com/cdn.csgold.bet/assets/img/rewards/${selectedRank}-case.png`}
            alt={`${selectedRank} Case`}
            width={296}
            height={190}
            className="w-[200px] transform drop-shadow-lg transition-transform hover:scale-105 sm:w-[250px] md:w-[275px] lg:ml-9 lg:w-[296px]"
            priority
          />
        </div>

        <div className="mt-6 flex flex-col items-center gap-4 px-2 sm:gap-5 sm:px-4 lg:mt-0 lg:min-w-[300px] lg:items-start lg:px-8">
          <div className="flex items-center justify-center gap-2 sm:gap-3 lg:justify-start">
            <h3 className="text-lg text-white [text-shadow:_0_0_10px_rgba(245,190,57,0.3)] sm:text-xl md:text-2xl">
              {selectedRank.charAt(0).toUpperCase() + selectedRank.slice(1)}{" "}
              Case
            </h3>
            <Image
              src="/assets/img/rewards/badge.png"
              alt="badge"
              width={33}
              height={29}
              className="h-6 w-auto sm:h-7 md:h-[29px]"
            />
          </div>

          <p className="max-w-[90%] text-center text-xs text-white [text-shadow:_0_0_8px_rgba(245,190,57,0.2)] sm:max-w-[80%] lg:max-w-[519px] lg:text-left">
            The higher your VIP Rank is, the better your VIP Case Rewards get,
            which you can open every 24 hours.
          </p>

          <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:gap-3">
            <Button
              variant={
                isSelectedRankHigher(selectedRank, currentRank)
                  ? "secondary"
                  : "gold"
              }
              onClick={handleViewRankCase}
              className="h-[33px] w-full rounded-sm text-xs sm:w-[125px] sm:text-sm"
            >
              {isSelectedRankHigher(selectedRank, currentRank)
                ? "LOCKED"
                : "Open rank case"}
            </Button>

            <Button variant="secondary" onClick={handleViewRankCase}>
              <span className="text-white/50">Inspect contents</span>
              <svg
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M6 11C8.76142 11 11 8.76142 11 6C11 3.23858 8.76142 1 6 1C3.23858 1 1 3.23858 1 6C1 8.76142 3.23858 11 6 11Z"
                  stroke="rgba(255,255,255,0.5)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M6 4V6"
                  stroke="rgba(255,255,255,0.5)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M6 8H6.01"
                  stroke="rgba(255,255,255,0.5)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Button>
          </div>

          <span className="text-center text-[10px] text-white/50 [text-shadow:_0_0_6px_rgba(245,190,57,0.15)] lg:text-left">
            5 keys remaining
          </span>
        </div>

        <div className="mt-6 flex flex-col items-center gap-4 border-t border-white/10 pt-6 sm:gap-5 lg:mt-0 lg:hidden lg:border-none lg:pt-0 xl:ml-16 xl:flex">
          <div className="flex flex-col items-center">
            <span className="text-center text-sm text-white sm:text-base md:text-lg lg:max-w-[260px] lg:text-[18px]">
              Total earned from VIP rewards
            </span>
            <h4 className="mt-1 text-xl text-[#F5BE39] sm:text-2xl md:text-[28px]">
              VIP Rewards
            </h4>
          </div>

          <div className="flex items-center gap-2">
            <div className="relative h-6 w-6 sm:h-[30px] sm:w-[30px]">
              <div className="absolute h-full w-full rounded-full bg-gradient-to-b from-[#F8D07C] to-[#F7C969]">
                <div className="absolute left-[11.4%] top-[13.4%] h-[77%] w-[77%] rounded-full bg-gradient-to-b from-[#F5BD47] to-[#F8D07C]" />
              </div>
            </div>
            <span className="text-xl text-[#F5BE39] sm:text-2xl">25,421</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CaseDisplay;
