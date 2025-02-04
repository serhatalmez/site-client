import { useEffect, useState } from "react";

import { DataTable } from "@/components/ui/table/data-table";
import { useAffiliatesContext } from "@/contexts/AffiliatesContext";
import type { IAffiliateReferral } from "@/features/affiliates/types";

import { columns } from "./referrals-columns";

const Referrals = () => {
  const { getReferrals } = useAffiliatesContext();

  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<IAffiliateReferral[]>([]);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [totalItems, setTotalItems] = useState(0);
  useEffect(() => {
    setLoading(true);
    getReferrals(page, pageSize).then((res) => {
      setData(res.users);
      setTotalItems(res.total);
      setLoading(false);
    });
  }, [getReferrals, page, pageSize]);

  return (
    <div className="flex h-auto w-full gap-4 border-gray-b bg-dark-main">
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

export { Referrals };
