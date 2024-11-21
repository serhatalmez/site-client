import Image from "next/image";
import React from "react";
import { Button } from "@/components/ui/button";

interface CaseDisplayProps {
  selectedRank: string;
  currentRank: string;
  handleViewRankCase: () => void;
  handleInspectRankCase: () => void;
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
  handleInspectRankCase,
}) => {
  return (
    <div className="relative order-1 min-h-[250px] w-full flex-none self-stretch overflow-hidden rounded-xl bg-gradient-to-r from-[rgba(10,10,10,0.85)] to-[rgba(8,8,8,0.85)] p-6 backdrop-blur">
      {/* Background effects */}
      <div className="absolute left-0 top-20 h-48 w-48 bg-[radial-gradient(81.39%_50%_at_50%_50%,#F5BE39_0%,rgba(245,190,57,0)_100%)] opacity-30 blur-2xl" />
      <div className="absolute left-8 top-24 h-20 w-20 bg-[radial-gradient(81.39%_50%_at_50%_50%,#F5BE39_0%,rgba(245,190,57,0)_100%)] opacity-40 blur-xl" />
      <div className="absolute left-36 top-8 h-20 w-20 bg-[radial-gradient(81.39%_50%_at_50%_50%,#F5BE39_0%,rgba(245,190,57,0)_100%)] opacity-40 blur-xl" />

      <div className="relative z-10 flex flex-col gap-8 md:flex-row md:items-center">
        {/* Case Image Section */}
        <div className="relative mx-auto w-full max-w-[320px] md:mx-0">
          <div className="relative aspect-[307/194] w-full">
            <Image
              src={`https://s3.us-east-1.amazonaws.com/cdn.csgold.bet/assets/img/rewards/${selectedRank}-case.png`}
              alt={`${selectedRank} Case`}
              fill
              className="object-contain drop-shadow-2xl transition-transform hover:scale-105"
              priority
            />
          </div>
        </div>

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
                onClick={
                  isSelectedRankHigher(selectedRank, currentRank)
                    ? undefined
                    : handleViewRankCase
                }
                className="w-full sm:w-32"
                disabled={isSelectedRankHigher(selectedRank, currentRank)}
              >
                {isSelectedRankHigher(selectedRank, currentRank)
                  ? "Level Up to unlock"
                  : "Open rank case"}
              </Button>
              <Button
                variant="secondary"
                onClick={handleInspectRankCase}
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
