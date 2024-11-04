import React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";

interface RakebackSectionProps {
  handleViewRakeCase: () => void;
  value: number;
}

const RakebackSection: React.FC<RakebackSectionProps> = ({
  handleViewRakeCase,
  value,
}) => {
  return (
    <div className="relative order-1 h-[250px] w-[1464px] flex-none self-stretch overflow-hidden rounded-xl bg-gradient-to-r from-[rgba(10,10,10,0.85)] to-[rgba(8,8,8,0.85)] backdrop-blur">
      <div className="absolute left-[35px] top-7 h-[194px] w-[307px] drop-shadow-[36px_9px_26.8px_rgba(0,0,0,1)]">
        <Image
          src="https://s3.us-east-1.amazonaws.com/cdn.csgold.bet/assets/img/rewards/rakeback-case.png"
          alt="Marble background"
          width={307}
          height={194}
          className="h-full w-full"
        />
      </div>

      <div className="absolute left-0 top-[89px] h-[198px] w-[198px] bg-[radial-gradient(81.39%_50%_at_50%_50%,#3CF3B1_0%,rgba(60,243,177,0)_100%)] opacity-[0.31] blur-[128px]" />
      <div className="absolute left-[36px] top-[105px] h-[87px] w-[87px] bg-[radial-gradient(81.39%_50%_at_50%_50%,#3CF3B1_0%,rgba(60,243,177,0)_100%)] opacity-[0.43] blur-[51px]" />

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
          <Button variant="gold" onClick={handleViewRakeCase}>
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
          <div className="relative h-[30px] w-[30px]">
            <div className="absolute inset-0 rounded-full bg-gradient-to-b from-[#F8D07C] to-[#F7C969]" />
            <div className="absolute inset-[3px] rounded-full bg-gradient-to-b from-[#F5BD47] to-[#F8D07C] shadow-[inset_0px_2px_1.5px_rgba(231,176,60,0.78)]" />
          </div>
          <span className="text-2xl font-bold text-[#F5BE39]">{value}</span>
        </div>
      </div>
    </div>
  );
};

export default RakebackSection;
