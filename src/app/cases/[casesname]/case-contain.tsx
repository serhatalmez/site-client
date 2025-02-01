import ItemCard from "@/app/battles/components/item-card";
import type { ICase } from "@/features/battles/types";
import { getPriceColor } from "@/utils/price-to-color";

interface CaseContainProps {
  caseData: ICase;
}

const CaseContain = ({ caseData }: CaseContainProps) => {
  return (
    <div className="w-full p-4">
      <div className="grid grid-cols-item-cards-horizontal gap-6">
        {caseData?.skins.map((item) =>
          item.skin ? (
            <div key={item.id} className="w-full min-w-0">
              <ItemCard
                color={getPriceColor(item.price, caseData.skins)}
                name={item.skin.name}
                odds={item.odds}
                price={item.price}
                imageUrl={item.skin.imageUrl}
                ticketStart={item.ticketStart}
                ticketEnd={item.ticketEnd}
                orientation="vertical"
              />
            </div>
          ) : null,
        )}
      </div>
    </div>
  );
};

export default CaseContain;
