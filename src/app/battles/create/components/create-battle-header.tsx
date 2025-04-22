"use client";

import { ChevronLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { settings } from "@/utils/settings";
import { Icons } from "@/constants/icons";

export function CreateBattleHeader() {
  return (
    <div className="flex items-center justify-between rounded size-full">
      <div className="relative flex gap-3">
        <Link href="/battles">
          <Button
            variant="secondary"
            size="icon"
          
          >
           <Icons.ChevronLeft  className="size-10" />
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
            className="absolute z-50 -translate-x-1/2 pointer-events-none -bottom-6 left-1/2"
          />
        )}
      </div>
    </div>
  );
}
