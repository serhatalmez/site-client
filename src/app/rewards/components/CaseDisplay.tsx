import Image from "next/image";
import React from "react";
<<<<<<< Updated upstream
=======

>>>>>>> Stashed changes
import { Button } from "@/components/ui/button";

interface CaseDisplayProps {
  selectedRank: string;
  currentRank: string;
  handleViewRankCase: () => void;
  isSelectedRankHigher: (selectedRank: string, currentRank: string) => boolean;
  keys: number;
  allTimeWins: number;
}

const CaseDisplay: React.FC<CaseDisplayProps> = ({
  selectedRank,
  currentRank,
  handleViewRankCase,
  isSelectedRankHigher,
  keys,
  allTimeWins,
}) => {
  return (
<<<<<<< Updated upstream
    <div className="relative order-1 min-h-[250px] w-full flex-none self-stretch overflow-hidden rounded-xl bg-gradient-to-r from-[rgba(10,10,10,0.85)] to-[rgba(8,8,8,0.85)] p-6 backdrop-blur">
      {/* Background effects */}
      <div className="absolute left-0 top-20 h-48 w-48 bg-[radial-gradient(81.39%_50%_at_50%_50%,#F5BE39_0%,rgba(245,190,57,0)_100%)] opacity-30 blur-2xl" />
      <div className="absolute left-8 top-24 h-20 w-20 bg-[radial-gradient(81.39%_50%_at_50%_50%,#F5BE39_0%,rgba(245,190,57,0)_100%)] opacity-40 blur-xl" />
      <div className="absolute left-36 top-8 h-20 w-20 bg-[radial-gradient(81.39%_50%_at_50%_50%,#F5BE39_0%,rgba(245,190,57,0)_100%)] opacity-40 blur-xl" />

      <div className="relative z-10 flex flex-col gap-8 md:flex-row md:items-center">
        {/* Case Image Section */}
        <div className="relative mx-auto w-full max-w-[320px] md:mx-0">
          <div className="relative aspect-[307/194] w-full">
=======
    <div className="relative mt-4 flex min-h-[300px] w-full flex-col overflow-hidden rounded-xl bg-[#0A0A0A]/85 p-4 backdrop-blur-lg sm:mt-6 sm:p-6 md:mt-8 md:min-h-[250px] lg:mt-10 lg:flex-row lg:items-center lg:p-8">
      <div className="absolute left-[-10%] top-[30%] size-[150px] rounded-full bg-[#F5BE39] opacity-30 blur-[100px] sm:size-[180px] md:left-[-64px] md:top-[89px] md:size-[198px] md:blur-[128px]" />
      <div className="absolute left-[10%] top-[35%] size-[60px] rounded-full bg-[#F5BE39] opacity-40 blur-2xl sm:size-[75px] md:left-[36px] md:top-[105px] md:size-[87px] md:blur-[51px]" />
      <div className="absolute left-[40%] top-[15%] size-[60px] rounded-full bg-[#F5BE39] opacity-40 blur-2xl sm:size-[75px] md:left-[151px] md:top-[35px] md:size-[87px] md:blur-[51px]" />

      <div className="relative z-10 flex w-full flex-col lg:flex-row lg:items-center">
        <div className="flex shrink-0 justify-center px-2 sm:px-4 lg:justify-start lg:px-0">
          <Image
            src={`https://s3.us-east-1.amazonaws.com/cdn.csgold.bet/assets/img/rewards/${selectedRank}-case.png`}
            alt={`${selectedRank} Case`}
            width={296}
            height={190}
            className="w-[200px] drop-shadow-lg transition-transform hover:scale-105 sm:w-[250px] md:w-[275px] lg:ml-9 lg:w-[296px]"
            priority
          />
        </div>

        <div className="mt-6 flex flex-col items-center gap-4 px-2 sm:gap-5 sm:px-4 lg:mt-0 lg:min-w-[300px] lg:items-start lg:px-8">
          <div className="flex items-center justify-center gap-2 sm:gap-3 lg:justify-start">
            <h3 className="text-lg text-white [text-shadow:_0_0_10px_rgba(245,190,57,0.3)] sm:text-xl md:text-2xl">
              {selectedRank.charAt(0).toUpperCase() + selectedRank.slice(1)}{" "}
              Case
            </h3>
>>>>>>> Stashed changes
            <Image
              src={`https://s3.us-east-1.amazonaws.com/cdn.csgold.bet/assets/img/rewards/${selectedRank}-case.png`}
              alt={`${selectedRank} Case`}
              fill
              className="object-contain drop-shadow-2xl transition-transform hover:scale-105"
              priority
            />
          </div>
        </div>

<<<<<<< Updated upstream
        {/* Content Section */}
        <div className="flex flex-1 flex-col gap-5 md:max-w-md">
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-center gap-2 md:justify-start">
              <h2 className="text-2xl font-bold leading-8 text-white">
                {selectedRank.charAt(0).toUpperCase() + selectedRank.slice(1)}{" "}
                Case
              </h2>
              <div className="relative h-7 w-8">
                <Image
                  src={`https://s3.us-east-1.amazonaws.com/cdn.csgold.bet/assets/img/rewards/${selectedRank.toLowerCase()}.png`}
                  alt="badge"
                  fill
                  className="object-contain"
                />
=======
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
            <div className="relative size-6 sm:size-[30px]">
              <div className="absolute size-full rounded-full bg-gradient-to-b from-[#F8D07C] to-[#F7C969]">
                <div className="absolute left-[11.4%] top-[13.4%] size-[77%] rounded-full bg-gradient-to-b from-[#F5BD47] to-[#F8D07C]" />
>>>>>>> Stashed changes
              </div>
            </div>
            <p className="text-center text-xs leading-normal text-white md:text-left">
              The higher your VIP Rank is, the better your VIP Case Rewards get,
              which you can open every 24 hours.
            </p>
          </div>

          {/* Buttons and Keys Section - Restructured for better mobile layout */}
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap justify-center gap-3 sm:flex-nowrap md:justify-start">
              <Button
                variant={
                  isSelectedRankHigher(selectedRank, currentRank)
                    ? "secondary"
                    : "gold"
                }
                onClick={handleViewRankCase}
                className="w-full sm:w-32"
              >
                {isSelectedRankHigher(selectedRank, currentRank)
                  ? "LOCKED"
                  : "Open rank case"}
              </Button>
              <Button
                variant="secondary"
                onClick={handleViewRankCase}
                className="w-full sm:w-auto"
              >
                <span className="text-white/50">Inspect contents</span>
              </Button>
            </div>
            {/* Keys counter moved outside button container */}
            <span className="text-center text-xs text-white/50 md:text-left">
              {keys} keys remaining
            </span>
          </div>
        </div>

        {/* Rewards Section */}
        <div className="flex flex-col items-center gap-1.5 md:ml-auto">
          <h3 className="text-center text-lg font-semibold text-white">
            Total earned from VIP rewards
          </h3>
          <div className="flex items-center gap-2">
            <div className="relative h-8 w-8">
              <div className="absolute inset-0 rounded-full bg-gradient-to-b from-[#F8D07C] to-[#F7C969]" />
              <div className="absolute inset-[3px] rounded-full bg-gradient-to-b from-[#F5BD47] to-[#F8D07C] shadow-[inset_0px_2px_1.5px_rgba(231,176,60,0.78)]" />
            </div>
            <span className="text-2xl font-bold text-gold-main">
              {allTimeWins.toLocaleString()}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CaseDisplay;
