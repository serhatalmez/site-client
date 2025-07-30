import Image from "next/image";

import type { CaseWithSkinsInterface } from "@/features/battles/types";
import Coin from "@/icons/coin.svg";
import { cn } from "@/lib/utils";

interface CaseDetailProps {
  caseData: CaseWithSkinsInterface;
}

const CaseDetail = ({ caseData }: CaseDetailProps) => {
  return (
    <div className="flex w-full flex-col items-center justify-center gap-4 rounded p-4 capitalize">
      <span className="text-lg font-semibold text-white">{caseData?.name}</span>
      <div className="relative h-32 w-full">
        {caseData && (
          <Image
            src={caseData.imageUrl}
            alt={caseData.name}
            fill
            className="object-contain object-top pb-6"
            draggable={false}
            unoptimized
            priority
          />
        )}
      </div>
      <div className="flex w-full flex-col gap-2 pb-1">
        <div className="flex w-full">
          <div
            className={cn(
              "relative h-1 w-full bg-green-500",
              !caseData?.tags.includes("LOW_RISK") && "opacity-50",
            )}
          >
            {caseData?.tags.includes("LOW_RISK") && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-3 w-1 rounded-full bg-white" />
              </div>
            )}
          </div>
          <div
            className={cn(
              "relative h-1 w-full bg-yellow-500",
              !caseData?.tags.includes("MEDIUM_RISK") && "opacity-50",
            )}
          >
            {caseData?.tags.includes("MEDIUM_RISK") && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-3 w-1 rounded-full bg-white" />
              </div>
            )}
          </div>
          <div
            className={cn(
              "relative h-1 w-full bg-red-500",
              !caseData?.tags.includes("HIGH_RISK") && "opacity-50",
            )}
          >
            {caseData?.tags.includes("HIGH_RISK") && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-3 w-1 rounded-full bg-white" />
              </div>
            )}
          </div>
        </div>
        <div className="flex w-full items-center">
          <div
            className={cn(
              "flex w-full items-center justify-center text-xs font-medium",
              !caseData?.tags.includes("LOW_RISK") && "opacity-20",
            )}
          >
            L
          </div>
          <div
            className={cn(
              "flex w-full items-center justify-center text-xs font-medium",
              !caseData?.tags.includes("MEDIUM_RISK") && "opacity-20",
            )}
          >
            M
          </div>
          <div
            className={cn(
              "flex w-full items-center justify-center text-xs font-medium",
              !caseData?.tags.includes("HIGH_RISK") && "opacity-20",
            )}
          >
            H
          </div>
        </div>
      </div>
      <div className="flex w-full items-center justify-center gap-1">
        <Coin className="size-4" />
        <span className="text-sm font-semibold">
          {caseData?.price.toLocaleString()}
        </span>
      </div>
    </div>
  );
};

export default CaseDetail;
