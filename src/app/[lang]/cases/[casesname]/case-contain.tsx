import ItemCard from "@/app/[lang]/battles/[id]/components/item-cards/item-card";
import type { CaseWithSkinsInterface } from "@/features/battles/types";
import { getPriceColorKey } from "@/utils/price-to-color";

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
          .map((item) => {
            item.color = getPriceColorKey(item.price, caseData.price);
            return (
              <div key={item.id} className="w-full min-w-0">
                <ItemCard item={item} />
              </div>
            );
          })}
      </div>
    </div>
  );
};

export default CaseContain;
