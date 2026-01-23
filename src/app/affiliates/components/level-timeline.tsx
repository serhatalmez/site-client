import Image from "next/image";
import React from "react";

import type { IAffiliate } from "@/features/affiliates/types";
import { TierList } from "./tiers";

function LevelTimeline({ affiliate }: { affiliate: IAffiliate }) {
  const currentTier = TierList[affiliate.level ? affiliate.level - 1 : 0];
  const nextTier = TierList[affiliate.level ? affiliate.level : 0];
  return (
    <div className="flex w-full items-center gap-4">
      <div className="flex items-center gap-1">
        <Image
          src={currentTier.icon}
          alt="tier"
          width={20}
          height={24}
          className="pt-0.5"
          unoptimized
        />
        <div
          className="text-sm font-semibold"
          style={{ color: currentTier.color }}
        >
          {currentTier.name}
        </div>
      </div>
      <div className="h-2 w-[200px] rounded bg-dark-1">
        <div
          className="h-2 rounded bg-primary"
          style={{
            width: `${(affiliate.level || 1) * 20}%`,
          }}
        />
      </div>
      <div className="flex items-center gap-1">
        <Image
          src={nextTier.icon}
          alt="tier"
          width={20}
          height={24}
          className="pt-0.5"
          unoptimized
        />
        <div
          className="text-sm font-semibold whitespace-nowrap"
          style={{ color: nextTier.color }}
        >
          {nextTier.name}
        </div>
      </div>
      {/* {affiliate.level && (
        <div className="flex items-center justify-stretch gap-2">
          {TierList.map((tier, i) => (
            <div
              key={i}
              className={cn(
                "flex items-center justify-center gap-1 rounded py-1 h-7 w-full",
                i === affiliate.level - 1 && "!min-w-24",
              )}
              style={{
                backgroundColor: `${tier.color}33`,
                opacity: i !== affiliate.level - 1 ? 0.5 : 1,
              }}
            >
              <Image
                src={tier.icon}
                alt="tier"
                width={20}
                height={24}
                className="pt-0.5"
                unoptimized
              />
              {i === affiliate.level - 1 && (
                <div
                  className="text-xs"
                  style={{
                    color: tier.color,
                  }}
                >
                  {tier.name}
                </div>
              )}
            </div>
          ))}
        </div>
      )} */}
    </div>
  );
}

export default LevelTimeline;
