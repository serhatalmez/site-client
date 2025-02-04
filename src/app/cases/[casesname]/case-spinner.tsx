import Spinner from "@/app/battles/[id]/components/spinner";
import type { ICase, ICaseSkin } from "@/features/battles/types";

interface CaseSpinnerProps {
  drops: ICaseSkin[];
  caseData?: ICase;
}

const CaseSpinner = ({ drops, caseData }: CaseSpinnerProps) => {
  return (
    <div className="flex w-full flex-wrap items-center justify-center">
      <Spinner type="SOLO" drops={drops} caseData={caseData} />
    </div>
  );
};

export default CaseSpinner;
