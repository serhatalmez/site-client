"use client";

import { Trans } from "@lingui/react/macro";
import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import ChevronLeft from "@/icons/chevron_left.svg";
import { settings } from "@/utils/settings";

export function CreateBattleHeader() {
  return (
    <div className="flex w-full items-center justify-between rounded">
      <div className="relative flex gap-3">
        <Link href="/battles">
          <Button variant="ghostLight" size="icon">
            <ChevronLeft className="size-10" />
          </Button>
        </Link>
        <div className="flex items-center gap-2 text-xl font-bold text-foreground">
          <span className="text-[#F0F2F5]">
            {" "}
            <Trans id="battle.create">Create Battle</Trans>
          </span>
        </div>

        {settings.eventMode === "xmas" && (
          <Image
            src="https://cdn.csgold.bet/assets/v2/xmas/under_battle_back.webp"
            alt="snow"
            width={70}
            height={50}
            className="pointer-events-none absolute -bottom-6 left-1/2 z-50 -translate-x-1/2"
          />
        )}
      </div>
    </div>
  );
}
