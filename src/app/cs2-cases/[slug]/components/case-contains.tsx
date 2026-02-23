"use client";

import ItemCard from "@/components/item-card";
import type { CaseWithSkinsInterface } from "@/features/battles/types";
import { getPriceColorKey } from "@/utils/price-to-color";
import { msg } from "@lingui/core/macro";

interface CaseContainsProps {
  skins: CaseWithSkinsInterface["skins"];
  casePrice: number;
}

const CaseContains = ({ skins, casePrice }: CaseContainsProps) => {
  return (
    <div className="flex w-full flex-col gap-3">
      <p className="text-xs font-semibold text-light-3">
        {msg`Case Contains`.message}
      </p>
      <div className="grid grid-cols-item-cards-horizontal gap-4">
        {skins
          .slice()
          .sort((a, b) => b.price - a.price)
          .map((item) => {
            item.color = getPriceColorKey(item.price, casePrice);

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

export default CaseContains;
