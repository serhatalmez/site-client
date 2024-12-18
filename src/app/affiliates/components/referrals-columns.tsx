"use client";
import type { ColumnDef } from "@tanstack/react-table";

import DisplayUser from "@/components/display-user";
import { Icons } from "@/constants/icons";
import type { IAffiliateReferral } from "@/features/affiliates/types";

export const columns: ColumnDef<IAffiliateReferral>[] = [
  {
    cell: ({ row }) => (
      <div className="flex items-center gap-2">
        {/* <Image
          src={row.original.user.avatar}
          alt={row.original.user.displayName}
          width={32}
          height={32}
          className="rounded-full"
        />
        <span>{row.original.user.displayName}</span> */}
        <DisplayUser user={row.original.user} noLevel />
      </div>
    ),
    header: "User",
  },
  {
    cell: ({ row }) =>
      row.original.deposited ? (
        <span className="text-green-500">Yes</span>
      ) : (
        <span className="text-red-500">No</span>
      ),
    header: "Deposited",
  },
  {
    cell: ({ row }) => (
      <div className="flex items-center gap-1">
        <span>
          <Icons.Coin />
        </span>
        <span>{row.original.wagered}</span>
      </div>
    ),
    header: "Wagered",
    accessorKey: "wagered",
  },
  {
    cell: ({ row }) => (
      <span>{new Date(row.original.activatedAt).toLocaleString()}</span>
    ),
    header: "Activated At",
  },
];
