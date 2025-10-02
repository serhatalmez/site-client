import { Trans } from "@lingui/react/macro";
import { useState } from "react";
import toast from "react-hot-toast";

import DisplayUser from "@/components/display-user";
import { Button } from "@/components/ui/button";
import type { IAffiliate } from "@/features/affiliates/types";
import { useDeviceSize } from "@/features/app/hooks/useMobile";
import type { IUser } from "@/features/user/types";
import AffiliateBanners from "@/icons/affiliate_banners.svg";

import AffiliateEarnings from "./affiliate-earnings";
import AffiliateStats from "./affiliate-stats";
import CreateAffiliateBranding from "./create-affiliate-branding";
import LevelTimeline from "./level-timeline";
import MyCode from "./my-code";

export default function OverviewMain({
  me,
  affiliate,
}: {
  me: IUser;
  affiliate: IAffiliate;
}) {
  const { isMobile, isTablet } = useDeviceSize();

  const [isCreateBrandingOpen, setIsCreateBrandingOpen] = useState(false);

  function handleCreateBranding() {
    if (isMobile || isTablet) {
      toast.error("This feature is not available on mobile.");

      return;
    }

    setIsCreateBrandingOpen(true);
  }

  return (
    <div className="flex w-full flex-col gap-4">
      <div className="grid w-full gap-4 sm:grid-cols-1 md:grid-cols-3">
        <div className="col-span-1 row-span-1 flex w-full flex-col justify-between gap-6 rounded border border-dark-1 bg-dark-2 p-6 md:col-span-2 md:row-span-2 md:flex-row">
          <div className="flex size-full flex-col justify-between gap-6">
            <DisplayUser
              avatarSize={44}
              user={me}
              showLevel
              className="gap-3"
            />
            <LevelTimeline affiliate={affiliate} />
          </div>
          <MyCode affiliate={affiliate} />
        </div>

        <AffiliateEarnings affiliate={affiliate} />

        <AffiliateStats affiliate={affiliate} />
        <div className="col-span-1 row-span-1 flex w-full flex-col items-center justify-between gap-3 rounded border border-dark-1 bg-dark-2 p-4 md:col-span-3 md:row-span-1 md:flex-row">
          <div className="flex items-center gap-6">
            <div className="flex items-center justify-center">
              <AffiliateBanners className="size-8 text-yellow-2" />
            </div>
            <div className="flex flex-col gap-2">
              <div className="text-sm font-semibold text-white">
                <Trans id="affiliate.banners.title">Affiliate Banners</Trans>
              </div>
              <div className="text-sm text-light-3">
                <Trans id="affiliate.banners.description">
                  Reach bigger audiences with customised CSGOLD graphics.
                </Trans>
              </div>
            </div>
          </div>
          <div className="group relative w-full md:w-auto">
            <Button
              disabled={!affiliate.code}
              size="md"
              className="h-10 w-full font-semibold md:w-auto"
              onClick={handleCreateBranding}
            >
              <Trans id="affiliate.banners.create">Create</Trans>
            </Button>
            {!affiliate.code && (
              <div className="pointer-events-none absolute inset-x-0 bottom-full mb-2 w-full rounded bg-gray-700 px-2 py-1 text-center text-xs text-white opacity-0 transition-opacity group-hover:opacity-100">
                <Trans id="affiliate.banners.set_code">
                  Please set affiliate code
                </Trans>
              </div>
            )}
          </div>
          <CreateAffiliateBranding
            isOpen={isCreateBrandingOpen}
            closeModal={() => setIsCreateBrandingOpen(false)}
            code={affiliate.code || null}
          />
        </div>
      </div>
    </div>
  );
}
