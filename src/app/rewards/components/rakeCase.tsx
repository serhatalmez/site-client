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
    <div className="relative order-1 min-h-[250px] w-full flex-none self-stretch overflow-hidden rounded-xl bg-gradient-to-r from-[rgba(10,10,10,0.85)] to-[rgba(8,8,8,0.85)] p-6 backdrop-blur">
      {/* Background effects */}
      <div className="absolute left-0 top-20 size-48 bg-[radial-gradient(81.39%_50%_at_50%_50%,#3CF3B1_0%,rgba(60,243,177,0)_100%)] opacity-30 blur-2xl" />
      <div className="absolute left-8 top-24 size-20 bg-[radial-gradient(81.39%_50%_at_50%_50%,#3CF3B1_0%,rgba(60,243,177,0)_100%)] opacity-40 blur-xl" />
      <div className="absolute left-36 top-8 size-20 bg-[radial-gradient(81.39%_50%_at_50%_50%,#3CF3B1_0%,rgba(60,243,177,0)_100%)] opacity-40 blur-xl" />

      <div className="relative z-10 flex min-h-[250px] items-center">
        {/* Left section with image and content */}
        <div className="flex flex-1 flex-col gap-8 md:flex-row md:items-center">
          {/* Case Image Section */}
          <div className="relative mx-auto h-48 w-80 md:mx-0">
            <Image
              src="https://s3.us-east-1.amazonaws.com/cdn.csgold.bet/assets/img/rewards/rakeback-case.png"
              alt="Rakeback Case"
              width={307}
              height={194}
              className="size-full drop-shadow-2xl transition-transform hover:scale-105"
              priority
            />
          </div>

          {/* Content Section */}
          <div className="flex flex-col gap-5 md:max-w-md">
            <div className="flex flex-col gap-2">
              <h2 className="text-center text-2xl font-bold leading-8 text-[#3CF3B1] md:text-left">
                Daily Rakeback Case
              </h2>
              <p className="text-center text-xs leading-normal text-white md:text-left">
                This case is openable for free every 24 hours. Make sure to
                visit everyday so you don&apos;t miss it.
              </p>
            </div>

            <div className="flex h-10 flex-wrap justify-center gap-3 sm:flex-nowrap md:justify-start">
              <Button
                variant="gold"
                onClick={handleOpenRakeCase}
                className="w-full sm:w-32"
              >
                Open case
              </Button>
              <Button
                variant="secondary"
                onClick={handleViewRakeCase}
                className="w-full sm:w-auto"
              >
                <span className="text-white/50">Inspect contents</span>
              </Button>
            </div>
          </div>
        </div>

        {/* Value Section - Exactly positioned */}
        <div className="absolute right-12 flex flex-col items-center gap-1.5">
          <h3 className="text-center text-lg font-semibold text-white">
            Next Claim Value
          </h3>
          <div className="flex items-center gap-2">
            <div className="relative size-8">
              <div className="absolute inset-0 rounded-full bg-gradient-to-b from-[#F8D07C] to-[#F7C969]" />
              <div className="absolute inset-[3px] rounded-full bg-gradient-to-b from-[#F5BD47] to-[#F8D07C] shadow-[inset_0px_2px_1.5px_rgba(231,176,60,0.78)]" />
            </div>
            <span className="text-2xl font-bold text-[#F5BE39]">{value}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RakebackSection;
