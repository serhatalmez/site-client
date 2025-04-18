"use client";

import { ChevronLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { settings } from "@/utils/settings";

export function CreateBattleHeader() {
  return (
    <div className="flex size-full items-center justify-between rounded">
      <div className="relative flex gap-3">
        <Link href="/battles">
          <Button
            variant="ghost"
            className="relative !pl-0 font-semibold transition-all duration-300 ease-in-out hover:!px-4"
          >
            <ChevronLeft className="size-5" />
            Back
          </Button>
        </Link>
        <div className="flex items-center gap-2 text-xl font-bold text-foreground">
          <span className="text-[#F0F2F5]">Create Battle</span>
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
