"use client";

import { Trans } from "@lingui/react/macro";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import ChevronLeft from "@/icons/chevron_left.svg";

export function CreateBattleHeader() {
  return (
    <div className="flex w-full items-center justify-between rounded">
      <div className="relative flex gap-3">
        <Link href="/battles">
          <Button variant="ghost" size="icon">
            <ChevronLeft className="size-10" />
          </Button>
        </Link>
        <div className="flex items-center gap-2 text-xl font-bold text-foreground">
          <span className="text-[#F0F2F5]">
            {" "}
            <Trans id="battle.create">Create Battle</Trans>
          </span>
        </div>
      </div>
    </div>
  );
}
