import Image from "next/image";
import React from "react";

import type { IAffiliate } from "@/features/affiliates/types";
import { TierList } from "./tiers";

function LevelTimeline({ affiliate }: { affiliate: IAffiliate }) {
  const currentTier = TierList[affiliate.level ? affiliate.level - 1 : 0];
  const nextTier = TierList[affiliate.level ? affiliate.level : 0];
  return (
    <div className="flex w-full items-center gap-4">
      <div className="flex items-center gap-2">
        {currentTier && (
          <>
            <Image
              src={currentTier.icon}
              alt="tier"
              width={12}
              height={12}
              unoptimized
            />
            <div className="whitespace-nowrap text-xs font-medium leading-none text-[#EBB72B]">
              {currentTier.name}
            </div>
          </>
        )}
      </div>
      <div className="h-2 w-[200px] rounded-sm bg-dark-1">
        <div
          className="h-2 rounded-sm bg-[#EBB72B]"
          style={{
            width: `${(affiliate.level || 1) * 20}%`,
          }}
        />
      </div>
      <div className="flex items-center gap-2">
        {nextTier && (
          <>
            <Image
              src={nextTier.icon}
              alt="tier"
              width={12}
              height={12}
              unoptimized
            />
            <div className="whitespace-nowrap text-xs font-medium leading-none text-[#EBB72B]">
              {nextTier.name}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default LevelTimeline;
