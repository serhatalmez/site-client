import ItemCard from "@/app/battles/[id]/components/item-cards/item-card";
import type { CaseWithSkinsInterface } from "@/features/battles/types";

interface CaseContainProps {
  caseData: CaseWithSkinsInterface;
}

const CaseContain = ({ caseData }: CaseContainProps) => {
  return (
    <div className="w-full pt-4">
      <div className="grid grid-cols-item-cards-horizontal gap-3">
        {caseData?.skins
          .slice()
          .sort((a, b) => b.price - a.price)
          .map((item) => (
            <div key={item.id} className="w-full min-w-0">
              <ItemCard item={item} />
            </div>
          ))}
      </div>
    </div>
  );
};

export default CaseContain;
