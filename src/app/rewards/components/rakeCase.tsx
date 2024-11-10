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
<<<<<<< Updated upstream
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
=======
    <div className="relative order-1 h-[250px] w-[1464px] flex-none self-stretch overflow-hidden rounded-xl bg-gradient-to-r from-[rgba(10,10,10,0.85)] to-[rgba(8,8,8,0.85)] backdrop-blur">
      <div className="absolute left-[35px] top-7 h-[194px] w-[307px] drop-shadow-[36px_9px_26.8px_rgba(0,0,0,1)]">
        <Image
          src="https://s3.us-east-1.amazonaws.com/cdn.csgold.bet/assets/img/rewards/rakeback-case.png"
          alt="Marble background"
          width={307}
          height={194}
          className="size-full"
        />
      </div>

      <div className="absolute left-0 top-[89px] size-[198px] bg-[radial-gradient(81.39%_50%_at_50%_50%,#3CF3B1_0%,rgba(60,243,177,0)_100%)] opacity-[0.31] blur-[128px]" />
      <div className="absolute left-[36px] top-[105px] size-[87px] bg-[radial-gradient(81.39%_50%_at_50%_50%,#3CF3B1_0%,rgba(60,243,177,0)_100%)] opacity-[0.43] blur-[51px]" />

      <div className="absolute left-[448px] top-[60px] flex w-[383px] flex-col gap-5">
        <div className="flex flex-col gap-2">
          <h2 className="text-[25px] font-bold leading-8 text-[#3CF3B1]">
            Daily Rakeback Case
          </h2>
          <p className="text-xs font-medium leading-[15px] text-white">
            This case is openable for free every 24 hours. Make sure to visit
            everyday so you don't miss it.
          </p>
        </div>

        <div className="flex h-[38px] gap-3">
          <Button variant="gold" onClick={handleOpenRakeCase}>
            Open Case
          </Button>
          <Button variant="secondary" onClick={handleViewRakeCase}>
            Inspect contents
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="ml-2"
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
      </div>

      <div className="absolute right-24 top-[82px] flex flex-col items-center gap-1.5">
        <h3 className="text-lg font-semibold text-white">Next Claim Value</h3>
        <div className="flex items-center gap-2">
          <div className="relative size-[30px]">
            <div className="absolute inset-0 rounded-full bg-gradient-to-b from-[#F8D07C] to-[#F7C969]" />
            <div className="absolute inset-[3px] rounded-full bg-gradient-to-b from-[#F5BD47] to-[#F8D07C] shadow-[inset_0px_2px_1.5px_rgba(231,176,60,0.78)]" />
>>>>>>> Stashed changes
          </div>
        </div>
      </div>
    </div>
  );
};

export default RakebackSection;
