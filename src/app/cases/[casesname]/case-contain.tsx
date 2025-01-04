import { useState } from "react";

import type { ICase } from "@/features/battles/types";
import { getPriceColor } from "@/utils/price-to-color";

import CaseItemCard from "./case-item-card";

interface CaseContainProps {
  caseData: ICase;
}

const CaseContain = ({ caseData }: CaseContainProps) => {
  const [openedCards, setOpenedCards] = useState<number[]>([]);

  const toggleOpenCard = (index: number) => {
    if (openedCards.includes(index)) {
      setOpenedCards(openedCards.filter((item) => item !== index));
    } else {
      setOpenedCards([...openedCards, index]);
    }
  };

  return (
    <>
      <div className="flex size-full rounded-md">
        <div className="grid grid-cols-3 gap-3 md:grid-cols-8">
          {caseData?.skins.map((item) => (
            <>
              {item.skin && (
                <CaseItemCard
                  key={item.id}
                  color={getPriceColor(item.price, caseData.skins)}
                  name={item.skin.name}
                  odds={item.odds}
                  price={item.price}
                  imageUrl={item.skin.imageUrl}
                  ticketStart={item.ticketStart}
                  ticketEnd={item.ticketEnd}
                  opened={openedCards.includes(item.id)}
                  openCard={() => toggleOpenCard(item.id)}
                />
              )}
            </>
          ))}
        </div>
      </div>
    </>
  );
};

export default CaseContain;
