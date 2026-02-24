import { Trans } from "@lingui/react/macro";
import toast from "react-hot-toast";

import { DataTable } from "@/components/ui/table/data-table";
import { getReferrals as getReferralsDomain } from "@/features/affiliates/domain";
import type {
  IAffiliate,
  IAffiliateReferral,
} from "@/features/affiliates/types";
import { useDeviceSize } from "@/features/app/hooks/useMobile";
import { EModalType } from "@/features/modal/types";
import type { FullUser } from "@/features/user/types";
import { useModal } from "@/hooks/useModal";

import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import AffiliateEarnings from "./affiliate-earnings";
import AffiliateStats from "./affiliate-stats";
import LevelTimeline from "./level-timeline";
import MyCode from "./my-code";

import { LevelArea } from "@/components/level-area";
import { Tabs } from "@/components/tabs";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import ReferralHistoryChart from "./referral-history-chart";
import { columns } from "./referrals-columns";

export default function OverviewMain({
  me,
  affiliate,
}: {
  me: FullUser;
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
      <div className="flex w-auto gap-4 rounded-lg p-4 max-md:grid max-md:grid-cols-1">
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
        <div className="flex flex-col justify-around max-md:gap-4">
          <div className="flex items-center gap-2">
            <LevelArea
              level={me.currentLevel.level}
              rank={me.currentLevel.tier}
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
        <div className="flex gap-3 max-md:flex-col">
          <div className="flex w-full flex-col gap-6 rounded-lg border border-[#202430] bg-dark-1 p-6">
            <Tabs
              tabs={[
                {
                  name: "All Time",
                  content: <ReferralHistoryChart period="all" />,
                },
                {
                  name: "Past Month",
                  content: <ReferralHistoryChart period="month" />,
                },
                {
                  name: "Past Week",
                  content: <ReferralHistoryChart period="week" />,
                },
              ]}
              variant="dark"
            />
          </div>
          <div className="flex min-w-[300px] flex-col gap-3 max-md:grid max-md:grid-cols-2">
            <div className="flex size-full items-center justify-between rounded-lg bg-dark-1 p-6 max-md:col-span-2">
              <div className="flex flex-col justify-between gap-3">
                <div className="flex items-center gap-1">
                  <div className="font-bold text-white">{affiliate.code}</div>
                </div>
                <div className="whitespace-nowrap text-sm font-semibold text-light-3">
                  <Trans id="affiliate.banners.title">Affiliate Banners</Trans>
                </div>
              </div>
              <div className="flex h-full items-center justify-center">
                <Button
                  variant="green"
                  className="h-10 px-6 text-sm font-semibold"
                  onClick={handleCreateBranding}
                >
                  <Trans id="affiliate.banners.create">Create</Trans>
                </Button>
              </div>
            </div>
            <AffiliateEarnings affiliate={affiliate} />
            <AffiliateStats affiliate={affiliate} />
          </div>
        </div>
      </div>
      {/*/>
       */}

      <div className="flex flex-col gap-4">
        <span className="text-xs font-semibold text-light-4">
          <Trans id="affiliates.referredList">Referred List</Trans>
        </span>
        <div className="border-gray-b flex h-auto w-full gap-4 overflow-hidden rounded-t-lg bg-dark-1 p-2">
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
            headerClassName="bg-dark-1"
            headClassName="p-4"
            cellClassName="px-4"
          />
        </div>
      </div>
    </div>
  );
}
