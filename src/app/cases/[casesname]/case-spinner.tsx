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
    <div className="flex w-full flex-wrap items-center justify-center">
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
