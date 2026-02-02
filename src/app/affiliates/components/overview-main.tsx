import { Trans } from "@lingui/react/macro";
import toast from "react-hot-toast";

import DisplayUser from "@/components/display-user";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/ui/table/data-table";
import { getReferrals as getReferralsDomain } from "@/features/affiliates/domain";
import type {
  IAffiliate,
  IAffiliateReferral,
} from "@/features/affiliates/types";
import { useDeviceSize } from "@/features/app/hooks/useMobile";
import { EModalType } from "@/features/modal/types";
import type { IUser } from "@/features/user/types";
import { useModal } from "@/hooks/useModal";
import AffiliateBanners from "@/icons/affiliate_banners.svg";
import Users from "@/icons/users.svg";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import AffiliateEarnings from "./affiliate-earnings";
import AffiliateStats from "./affiliate-stats";
import LevelTimeline from "./level-timeline";
import MyCode from "./my-code";

import { LevelArea } from "@/components/level-area";
import { Tabs } from "@/components/tabs";
import Image from "next/image";
import { columns } from "./referrals-columns";

export default function OverviewMain({
  me,
  affiliate,
}: {
  me: IUser;
  affiliate: IAffiliate;
}) {
  const { isMobile, isTablet } = useDeviceSize();
  const createBrandingModal = useModal(EModalType.CREATE_AFFILIATE_BRANDING);
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<IAffiliateReferral[]>([]);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [totalItems, setTotalItems] = useState(0);

  const { data: referralsData, isLoading } = useQuery({
    queryKey: ["GET_AFFILIATE_REFERRALS", page, pageSize],
    queryFn: () => getReferralsDomain(page, pageSize),
  });

  useEffect(() => {
    setLoading(true);

    if (referralsData?.data) {
      setData(referralsData?.data.users || []);
      setTotalItems(referralsData?.data.total || 0);
    }

    setLoading(isLoading);
  }, [referralsData]);

  function handleCreateBranding() {
    if (isMobile || isTablet) {
      toast.error("This feature is not available on mobile.");
      return;
    }

    createBrandingModal.openModal({ code: affiliate.code || null });
  }

  return (
    <div className="flex w-full flex-col gap-8">
      <div className="flex w-auto gap-4 bg-dark-1 rounded-lg p-4">
        <div className="flex size-16 min-h-16 min-w-16 items-center justify-center">
          <div className="relative flex size-16 items-center justify-center">
            <div className="absolute left-0 top-0 size-16 rounded-full border border-green-5 opacity-10"></div>
            <div className="relative z-50 flex size-14 items-center justify-center rounded-full border-2 border-green-5">
              <div className="absolute left-3.5 top-2.5 size-8 rounded-full bg-green-5 blur-md"></div>
              <Image
                width={48}
                height={48}
                src={me.avatar}
                alt="User Avatar"
                className="z-50 rounded-full"
              />
            </div>
          </div>
        </div>
        <div className="flex flex-col justify-center gap-1">
          <div className="flex items-center gap-2">
            <LevelArea
              level={me.currentLevel.Level}
              rank={me.currentLevel.Tier}
              role={me.role}
            />
            <span className="text-lg font-semibold text-light-1">
              {me.username}
            </span>
          </div>
          <LevelTimeline affiliate={affiliate} />
        </div>
      </div>
      <MyCode affiliate={affiliate} />
      <div className="flex flex-col gap-4">
        <span className="text-xs font-semibold text-light-4">
          <Trans id="affiliates.statistics">Statistics</Trans>
        </span>
        <div className="flex gap-3">
          <div className="flex flex-col p-6 gap-6 rounded-lg border border-[#202430] bg-dark-1 w-full">
            <Tabs
              tabs={[
                {
                  name: "All Time",
                  content: <></>,
                },
                {
                  name: "Past Month",
                  content: <></>,
                },
                { name: "Past Week", content: <></> },
              ]}
              variant="dark"
            />
            <div className="flex items-center justify-center h-full">
              <div className="flex flex-col items-center gap-4">
                <Users className="size-3.5 text-light-4" />
                <span className="text-xs font-semibold text-light-4">
                  No referral activity yet
                </span>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-3 min-w-[300px]">
            <AffiliateEarnings affiliate={affiliate} />
            <AffiliateStats affiliate={affiliate} />
          </div>
        </div>
      </div>
      {/*/>
      <AffiliateBanners className="size-8 text-primary" /> */}

      <div className="flex flex-col gap-4">
        <span className="text-xs font-semibold text-light-4">
          <Trans id="affiliates.referredList">Referred List</Trans>
        </span>
        <div className="flex h-auto w-full gap-4 rounded-t-lg overflow-hidden border-gray-b bg-dark-1">
          <DataTable
            data={data}
            columns={columns}
            pageSize={pageSize}
            isLoading={loading}
            pageSizeOptions={[5, 10, 15, 20]}
            totalItems={totalItems}
            currentPage={page}
            onCurrentPageChange={setPage}
            onPageSizeChange={setPageSize}
            onSortingChange={() => {}}
            headerClassName="bg-dark-2 p-3"
            headClassName="p-4"
          />
        </div>
      </div>
    </div>
  );
}
