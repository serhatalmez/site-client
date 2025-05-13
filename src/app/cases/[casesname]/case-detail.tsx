import Image from "next/image";
import { twMerge } from "tailwind-merge";

import { Button } from "@/components/ui/button";
import type { CaseWithSkinsInterface } from "@/features/battles/types";
import Coin from "@/icons/coin.svg";
import { commafy } from "@/utils/commafy";

interface CaseDetailProps {
  caseData: CaseWithSkinsInterface;
  caseAmount: number;
  setCaseAmount: (amount: number) => void;
  handleOpenCase: () => void;
  handleOpenDemoCase: () => void;
  isSpinning: boolean;
}

const CaseDetail = ({
  caseData,
  caseAmount,
  setCaseAmount,
  handleOpenCase,
  handleOpenDemoCase,
  isSpinning,
}: CaseDetailProps) => {
  return (
    <div className="flex size-full flex-col items-center justify-center gap-4 rounded bg-dark-2 p-4 capitalize md:w-72">
      <span className="text-lg font-semibold text-white">{caseData?.name}</span>
      <div className="relative h-32 w-full">
        {caseData && (
          <Image
            src={caseData.imageUrl}
            alt={caseData.name}
            fill
            className="object-contain object-top pb-6"
          />
        )}
      </div>
      <div className="flex w-full flex-col gap-2 pb-1">
        <div className="flex w-full">
          <div
            className={twMerge(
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
            className={twMerge(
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
            className={twMerge(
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
            className={twMerge(
              "flex w-full items-center justify-center text-xs font-medium",
              !caseData?.tags.includes("LOW_RISK") && "opacity-20",
            )}
          >
            L
          </div>
          <div
            className={twMerge(
              "flex w-full items-center justify-center text-xs font-medium",
              !caseData?.tags.includes("MEDIUM_RISK") && "opacity-20",
            )}
          >
            M
          </div>
          <div
            className={twMerge(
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
      <div className="flex w-full items-center justify-between gap-2">
        {[1, 2, 3, 4].map((amount) => (
          <Button
            key={amount}
            size="sm"
            variant={caseAmount === amount ? "default" : "ghost"}
            className="w-full"
            onClick={() => setCaseAmount(amount)}
            disabled={isSpinning}
          >
            {amount}
          </Button>
        ))}
      </div>
      <div className="flex w-full flex-col items-center gap-2">
        <Button
          variant="green"
          className="w-full"
          onClick={handleOpenCase}
          disabled={isSpinning}
          requiresAuth
        >
          <div className="flex items-center gap-2">
            <span>Open for</span>
            <div className="flex items-center gap-0.5">
              <Coin />
              <span>{commafy(caseAmount * (caseData?.price ?? 0))}</span>
            </div>
          </div>
        </Button>
        <Button
          variant={"secondary"}
          className="w-full"
          onClick={handleOpenDemoCase}
          requiresAuth
        >
          Demo Spin
        </Button>
      </div>
    </div>
  );
};

export default CaseDetail;
