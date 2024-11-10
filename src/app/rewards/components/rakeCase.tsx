import Image from "next/image";
import React from "react";

import { Button } from "@/components/ui/button";

interface RakebackSectionProps {
  handleViewRakeCase: () => void;
  handleOpenRakeCase: () => void;
  value: number;
}

const RakebackSection: React.FC<RakebackSectionProps> = ({
  handleViewRakeCase,
  handleOpenRakeCase,
  value,
}) => {
  return (
    <div className="relative min-h-[250px] w-full overflow-hidden rounded-xl bg-gradient-to-r from-[rgba(10,10,10,0.85)] to-[rgba(8,8,8,0.85)] p-4 backdrop-blur sm:p-6">
      {/* Decorative gradients */}
      <div className="absolute left-0 top-20 h-48 w-48 bg-[radial-gradient(81.39%_50%_at_50%_50%,#3CF3B1_0%,rgba(60,243,177,0)_100%)] opacity-30 blur-2xl" />
      <div className="absolute left-8 top-24 h-20 w-20 bg-[radial-gradient(81.39%_50%_at_50%_50%,#3CF3B1_0%,rgba(60,243,177,0)_100%)] opacity-40 blur-xl" />
      <div className="absolute left-36 top-8 h-20 w-20 bg-[radial-gradient(81.39%_50%_at_50%_50%,#3CF3B1_0%,rgba(60,243,177,0)_100%)] opacity-40 blur-xl" />

      <div className="relative z-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center">
          {/* Image container */}
          <div className="relative mx-auto w-full max-w-[280px] sm:max-w-[320px] lg:mx-0">
            <div className="relative aspect-[307/194] w-full">
              <Image
                src="https://s3.us-east-1.amazonaws.com/cdn.csgold.bet/assets/img/rewards/rakeback-case.png"
                alt="Rakeback Case"
                fill
                className="object-contain drop-shadow-2xl transition-transform hover:scale-105"
                priority
              />
            </div>
          </div>

          {/* Content Section */}
          <div className="flex flex-1 flex-col gap-5">
            <div className="flex flex-col gap-2">
              <h2 className="text-center text-xl font-bold leading-8 text-[#3CF3B1] sm:text-2xl lg:text-left">
                Daily Rakeback Case
              </h2>
              <p className="text-center text-xs leading-normal text-white lg:text-left">
                This case is openable for free every 24 hours. Make sure to
                visit everyday so you don&apos;t miss it.
              </p>
            </div>

            <div className="flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
              <Button
                variant="gold"
                onClick={handleOpenRakeCase}
                className="h-10 w-full sm:w-32"
              >
                Open case
              </Button>
              <Button
                variant="secondary"
                onClick={handleViewRakeCase}
                className="h-10 w-full sm:w-auto"
              >
                <span className="text-white/50">Inspect contents</span>
              </Button>
            </div>
          </div>

          {/* Value indicator - Updated to match CaseDisplay styling */}
          <div className="flex flex-col items-center gap-1.5 lg:ml-auto">
            <h3 className="text-center text-lg font-semibold text-white">
              Next Claim Value
            </h3>

            <div className="flex items-center gap-2">
              <div className="relative h-8 w-8">
                <div className="absolute inset-0 rounded-full bg-gradient-to-b from-[#F8D07C] to-[#F7C969]" />
                <div className="absolute inset-[3px] rounded-full bg-gradient-to-b from-[#F5BD47] to-[#F8D07C] shadow-[inset_0px_2px_1.5px_rgba(231,176,60,0.78)]" />
              </div>
              <span className="text-2xl font-bold text-gold-main">{value}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RakebackSection;
