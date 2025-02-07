import Image from "next/image";
import React from "react";

import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";
interface RakebackSectionProps {
  handleOpenRakeCase: () => void;
  handleViewRakeCase: () => void;
  value: number;
}

const RakebackSection: React.FC<RakebackSectionProps> = ({
  handleOpenRakeCase,
  handleViewRakeCase,
  value,
}) => {
  return (
    <div className="relative w-full p-4 sm:p-6 lg:p-8">
      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center">
        <div className="flex flex-1 flex-col gap-5">
          <div className="flex flex-col gap-4">
            <div className="inline-flex flex-col items-start gap-4 text-xl font-bold text-white sm:flex-row sm:items-center sm:gap-4 sm:text-2xl lg:text-left">
              <span>Daily Rakeback Case</span>
              <Button
                variant="default"
                onClick={handleOpenRakeCase}
                size={"sm"}
              >
                Open case
              </Button>
              <Button
                variant="secondary"
                onClick={handleViewRakeCase}
                size={"sm"}
              >
                Inspect case
              </Button>
            </div>

            <p className="text-sm text-foreground">
              This case is openable for free every 24 hours. Make sure to visit
              everyday so you don&apos;t miss it.
            </p>
          </div>

          <div className="inline-flex flex-col gap-2 rounded-lg border border-gray-secondary bg-dark-main p-4 shadow-dark-secondary-box">
            <div className="flex items-center gap-2">
              <Icons.Logo className="size-4 text-gold-main" />
              <p className="text-xs text-white">
                This case is openable for free every 24 hours
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Icons.Logo className="size-4 text-gold-main" />
              <p className="text-xs text-white">
                The more you play, the higher the value of the case
              </p>
            </div>
          </div>

          <div className="flex justify-start gap-2">
            <p className="flex items-center gap-2 rounded border border-gray-secondary bg-dark-main p-2 text-sm text-white shadow-dark-secondary-box">
              Next Claim Value | <Icons.Coin className="size-4" />
              <span className="text-gold-main">{value}</span>
            </p>
          </div>
        </div>
        <div className="relative mt-6 lg:ml-6 lg:mt-0">
          <div className="absolute left-1/2 top-1/2 h-48 w-96 -translate-x-1/2 -translate-y-1/2 bg-gold-main/20 blur-3xl" />

          <div className="absolute left-1/2 top-1/2 h-32 w-64 -translate-x-1/2 -translate-y-1/2 bg-white/10 blur-2xl" />

          <div className="relative">
            <Image
              src="https://cdn.csgold.bet/assets/v2/rewards/t_on_cases.png"
              alt="Daily Rakeback Case"
              width={700}
              height={400}
              className="relative z-10 w-full max-w-[700px] object-contain"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default RakebackSection;
