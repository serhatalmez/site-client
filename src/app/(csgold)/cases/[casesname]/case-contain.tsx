import { Trans } from "@lingui/react/macro";

import ItemCard from "@/app/(csgold)/battles/[id]/components/item-cards/item-card";
import type { CaseWithSkinsInterface } from "@/features/battles/types";
import { getPriceColorKey } from "@/utils/price-to-color";

interface CaseContainProps {
  caseData: CaseWithSkinsInterface;
}

const CaseContain = ({ caseData }: CaseContainProps) => {
  return (
    <div className="flex w-full flex-col gap-4">
      <p className="text-sm font-semibold text-light-4">
        {" "}
        <Trans id="case.contains.items">Items in this case</Trans>
      </p>
      <div className="grid grid-cols-item-cards-horizontal gap-2">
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
