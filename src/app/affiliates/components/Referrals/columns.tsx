"use client";
import type { ColumnDef } from "@tanstack/react-table";
import Image from "next/image";

import type { IAffilateReferral } from "@/features/affiliates/types";

export const columns: ColumnDef<IAffilateReferral>[] = [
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
];
