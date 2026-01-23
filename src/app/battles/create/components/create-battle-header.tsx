"use client";

import { Trans } from "@lingui/react/macro";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import ChevronLeft from "@/icons/chevron_left.svg";

export function CreateBattleHeader() {
  return (
    <div className="flex w-full items-center justify-between">
      <Button href="/battles" variant={"link"} size={"sm-icon"}>
        <ChevronLeft /> Back to Battles
      </Button>
    </div>
  );
}
