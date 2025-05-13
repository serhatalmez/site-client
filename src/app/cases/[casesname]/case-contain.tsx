import ItemCard from "@/app/battles/components/item-card";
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
          .map((item) => (
            <div key={item.id} className="w-full min-w-0">
              <ItemCard
                color={getPriceColorKey(item.price, caseData.skins)}
                name={item.name}
                odds={item.odds}
                price={item.price}
                imageUrl={item.imageUrl}
                ticketStart={item.ticketStart}
                ticketEnd={item.ticketEnd}
                orientation="vertical"
              />
            </div>
          ))}
      </div>
    </div>
  );
};

export default CaseContain;
