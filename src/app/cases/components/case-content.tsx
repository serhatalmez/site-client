import React from "react";

import { CaseItem } from "@/app/cases/components/case-item";
import { Icons } from "@/constants/icons";
import type { ICaseSkin } from "@/features/battles/types";

interface CaseContentsProps {
  scaleFactor: number;
  caseData: {
    skins: ICaseSkin[];
  };
}

const CaseContents = React.memo(
  ({ scaleFactor = 1, caseData }: CaseContentsProps) => {
    return (
      <div className="rounded-lg p-4 md:p-6">
        <h2 className="mb-4 flex items-center gap-1 text-sm text-white md:mb-6 md:text-base">
          <Icons.CaseIcon className="size-3 md:size-4" />
          Case Contains
        </h2>
        <div
          className="mx-auto grid gap-4"
          style={{
            gridTemplateColumns:
              scaleFactor === 1
                ? "repeat(auto-fill, minmax(120px, 1fr))"
                : `repeat(auto-fill, minmax(${150 * scaleFactor}px, 1fr))`,
            gap: `${scaleFactor === 1 ? "0.5rem" : "0.25rem"}`,
          }}
        >
          {caseData?.skins?.map((item: ICaseSkin) => (
            <CaseItem
              key={item.id}
              item={item}
              scaleFactor={scaleFactor}
              caseData={caseData}
            />
          ))}
        </div>
      </div>
    );
  },
);

CaseContents.displayName = "CaseContents";

export { CaseContents };
