import { Button } from "@/components/ui/button";
import type { IAffiliate } from "@/features/affiliates/types";
import type { IUser } from "@/features/user/types";
import AffiliateBanners from "@/icons/affiliate_banners.svg";

import AffiliateEarnings from "./affiliate-earnings";
import AffiliateStats from "./affiliate-stats";
import Avatar from "./avatar";
import LevelTimeline from "./level-timeline";
import MyCode from "./my-code";
export default function OverviewMain({
  me,
  affiliate,
}: {
  me: IUser;
  affiliate: IAffiliate;
}) {
  return (
    <div className="flex w-full flex-col gap-4">
      <div className="grid w-full gap-4 sm:grid-cols-1 md:grid-cols-3">
        <div className="col-span-1 row-span-1 flex w-full flex-col justify-between gap-6 rounded border border-gray-secondary bg-dark-secondary p-6 md:col-span-2 md:row-span-2 md:flex-row">
          <div className="flex size-full flex-col justify-between gap-6">
            <Avatar me={me} />
            <LevelTimeline affiliate={affiliate} />
          </div>
          <MyCode affiliate={affiliate} />
        </div>

        <AffiliateEarnings affiliate={affiliate} />

        <AffiliateStats affiliate={affiliate} />
        <div className="col-span-1 row-span-1 flex w-full flex-col items-center justify-between gap-3 rounded border border-gray-secondary bg-dark-secondary p-4 md:col-span-3 md:row-span-1 md:flex-row">
          <div className="flex items-center gap-6">
            <div className="flex items-center justify-center">
              <AffiliateBanners className="size-8 text-yellow-2" />
            </div>
            <div className="flex flex-col gap-2">
              <div className="text-sm font-semibold text-white">
                Affiliate Banners
              </div>
              <div className="text-sm text-light-3">
                Reach bigger audiences with customised CSGold graphics
              </div>
            </div>
          </div>
          <div className="flex w-full items-center justify-center md:w-auto">
            <Button size={"md"} className="h-10 w-full font-semibold md:w-auto">
              Create
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
