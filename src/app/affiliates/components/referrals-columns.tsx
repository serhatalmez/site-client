"use client";
import { t } from "@lingui/core/macro";
import type { ColumnDef } from "@tanstack/react-table";

import DisplayUser from "@/components/display-user";
import type { IAffiliateReferral } from "@/features/affiliates/types";
import Coin from "@/icons/coin.svg";

export const columns: ColumnDef<IAffiliateReferral>[] = [
  {
    cell: ({ row }) => (
      <div className="flex items-center gap-2">
        <DisplayUser user={{ ...row.original.user, isAnon: false }} noLevel />
      </div>
    ),
    header: t`User`,
  },
  {
    cell: ({ row }) => (
      <div className="flex items-center gap-1">
        <span>
          <Coin />
        </span>
        <span>{row.original.totalDeposited}</span>
      </div>
    ),
    header: t`Deposited`,
  },
  {
    cell: ({ row }) => (
      <div className="flex items-center gap-1">
        <span>
          <Coin />
        </span>
        <span>{row.original.totalWagered}</span>
      </div>
    ),
    header: t`Wagered`,
  },
  {
    cell: ({ row }) => (
      <span>{new Date(row.original.activatedAt).toLocaleString()}</span>
    ),
    header: t`Activated At`,
  },
  {
    cell: ({ row }) =>
      row.original.deactivatedAt ? (
        <span>{new Date(row.original.deactivatedAt).toLocaleString()}</span>
      ) : (
        <span></span>
      ),
    header: t`Deactivated At`,
  },
  {
    cell: ({ row }) => row.original.state,
    header: t`Status`,
  },
];
