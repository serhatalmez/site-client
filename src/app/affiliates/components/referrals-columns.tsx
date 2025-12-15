"use client";
import { msg } from "@lingui/core/macro";
import { Trans } from "@lingui/react";
import type { ColumnDef } from "@tanstack/react-table";

import DisplayUser from "@/components/display-user";
import type { IAffiliateReferral } from "@/features/affiliates/types";
import Coin from "@/icons/coin.svg";

export const columns: ColumnDef<IAffiliateReferral>[] = [
  {
    id: "user",
    cell: ({ row }) => (
      <div className="flex items-center gap-2">
        <DisplayUser user={{ ...row.original.user, isAnon: false }} noLevel />
      </div>
    ),
    header: () => <Trans id={msg`User`.id} />,
  },
  {
    id: "totalDeposited",
    cell: ({ row }) => (
      <div className="flex items-center gap-1">
        <span>
          <Coin />
        </span>
        <span>{row.original.totalDeposited}</span>
      </div>
    ),
    header: () => <Trans id={msg`Deposited`.id} />,
  },
  {
    id: "totalWagered",
    cell: ({ row }) => (
      <div className="flex items-center gap-1">
        <span>
          <Coin />
        </span>
        <span>{row.original.totalWagered}</span>
      </div>
    ),
    header: () => <Trans id={msg`Wagered`.id} />,
  },
  {
    id: "activatedAt",
    cell: ({ row }) => (
      <span>{new Date(row.original.activatedAt).toLocaleString()}</span>
    ),
    header: () => <Trans id={msg`Activated At`.id} />,
  },
  {
    id: "deactivatedAt",
    cell: ({ row }) =>
      row.original.deactivatedAt ? (
        <span>{new Date(row.original.deactivatedAt).toLocaleString()}</span>
      ) : (
        <span></span>
      ),
    header: () => <Trans id={msg`Deactivated At`.id} />,
  },
  {
    id: "state",
    cell: ({ row }) => row.original.state,
    header: () => <Trans id={msg`Status`.id} />,
  },
];
