"use client";
import type { ColumnDef } from "@tanstack/react-table";
import Image from "next/image";

import type { IAffiliateReferral } from "@/features/affiliates/types";

export const columns: ColumnDef<IAffiliateReferral>[] = [
  {
    cell: ({ row }) => (
      <div className="flex items-center gap-2">
        <Image
          src={row.original.user.avatar}
          alt={row.original.user.displayName}
          width={32}
          height={32}
          className="rounded-full"
        />
        <span>{row.original.user.displayName}</span>
      </div>
    ),
    header: "User",
  },
  {
    cell: ({ row }) => (row.original.deposited ? "Yes" : "No"),
    header: "Deposited",
  },
  {
    cell: ({ row }) => <span>{row.original.wagered}</span>,
    header: "Wagered",
  },
  {
    cell: ({ row }) => (
      <span>{new Date(row.original.activatedAt).toLocaleString()}</span>
    ),
    header: "Activated At",
  },
];
