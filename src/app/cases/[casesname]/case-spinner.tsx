"use client";

import { useShallow } from "zustand/react/shallow";

import { CaseSpinner } from "@/components/case-spinner";
import { useAppStore } from "@/features/app/store";
import type {
  CaseSkinInterface,
  CaseWithSkinsInterface,
} from "@/features/battles/types";
import type { IServerInfo } from "@/features/site/types";
import { cn } from "@/lib/utils";

interface CaseSpinnerProps {
  drops: CaseSkinInterface[];
  caseData: CaseWithSkinsInterface | undefined;
  amount: number;
}
const generateSeed = (caseData: CaseWithSkinsInterface) => {
  return `case-${caseData?.id}-${Date.now()}`;
};

const CaseSpinnerWrapper = ({ drops, caseData, amount }: CaseSpinnerProps) => {
  const { serverInfo } = useAppStore(
    useShallow((serverInfo) => ({ serverInfo: serverInfo.serverInfo })),
  );
  return (
    <div
      className={cn(
        "flex w-full flex-row ",
        amount > 1 ? "min-h-64" : "justify-center items-center",
      )}
    >
      {Array.from({ length: amount }).map((_, index) => (
        <div className="size-full" key={index}>
          <CaseSpinner
            drops={drops}
            currentCase={caseData}
            orientation={amount === 1 ? "horizontal" : "vertical"}
            serverInfo={serverInfo as IServerInfo}
            seed={generateSeed(caseData as CaseWithSkinsInterface)}
          />
        </div>
      ))}
    </div>
  );
};

export default CaseSpinnerWrapper;
