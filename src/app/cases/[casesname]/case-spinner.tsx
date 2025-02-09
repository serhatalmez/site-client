import Spinner from "@/app/battles/[id]/components/spinner";
import type { ICase, ICaseSkin } from "@/features/battles/types";

interface CaseSpinnerProps {
  drops: ICaseSkin[];
  caseData?: ICase;
  amount: number;
}

const CaseSpinner = ({ drops, caseData, amount }: CaseSpinnerProps) => {
  return (
    <>
      {Array.from({ length: amount }).map((_, index) => (
        <div
          className="flex w-full flex-wrap items-center justify-center"
          key={index}
        >
          <Spinner
            type="SOLO"
            drops={drops[index] ? [{ ...drops[index] }] : []}
            caseData={caseData}
            seat={index}
            isVertical={amount > 1 ? true : false}
          />
        </div>
      ))}
    </>
  );
};

export default CaseSpinner;
