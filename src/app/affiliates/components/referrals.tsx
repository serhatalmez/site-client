import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";

import { DataTable } from "@/components/ui/table/data-table";
import { getReferrals as getReferralsDomain } from "@/features/affiliates/domain";
import type { IAffiliateReferral } from "@/features/affiliates/types";

import { columns } from "./referrals-columns";

const Referrals = () => {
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

  return (
    <div className="flex h-auto w-full gap-4 rounded border-gray-b bg-dark-2 p-4">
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
      />
    </div>
  );
};

export default Referrals;
