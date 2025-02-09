import { twMerge } from "tailwind-merge";
import { useShallow } from "zustand/react/shallow";

import Spinner from "@/app/battles/[id]/components/spinner";
import { useAppStore } from "@/features/app/store";
import type { ICase, ICaseSkin } from "@/features/battles/types";

interface CaseSpinnerProps {
  drops: ICaseSkin[];
  caseData?: ICase;
  amount: number;
}

const CaseSpinner = ({ drops, caseData, amount }: CaseSpinnerProps) => {
  const isMobile = useAppStore(useShallow((state) => state.isMobile));

  return (
    <div
      className={twMerge(
        "flex w-full flex-row max-md:flex-col",
        amount > 1 ? "min-h-64" : "justify-center items-center",
      )}
    >
      {Array.from({ length: amount }).map((_, index) => (
        <div className="w-full" key={index}>
          <Spinner
            type="SOLO"
            drops={drops[index] ? [{ ...drops[index] }] : []}
            caseData={caseData}
            seat={index}
            isVertical={amount > 1 && !isMobile ? true : false}
          />
        </div>
      ))}
    </div>
  );
};

export default CaseSpinner;
