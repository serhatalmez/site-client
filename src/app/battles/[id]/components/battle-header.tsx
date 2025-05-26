import { ChevronLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { VolumeSlider } from "@/components/volume-slider";
import { EBattleMode } from "@/features/battles/constants";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import BattleCursed from "@/icons/battle_cursed.svg";
import Bolt from "@/icons/bolt.svg";
import CaseIcon from "@/icons/cases.svg";
import Clover from "@/icons/clover.svg";
import LinkIcon from "@/icons/link.svg";
import Logo from "@/icons/logo.svg";
import Safety from "@/icons/safety.svg";
import TierLocked from "@/icons/tier_locked.svg";
import Warning from "@/icons/warning.svg";

interface BattleHeaderProps {
  isCrazyMode: boolean;
  battleMode: EBattleMode;
  isFastSpin: boolean;
  isGoldenSpin: boolean;
  isPrivate: boolean;
  createdAt: string;
  battleId: string;
  eosBlockId: number | undefined;
  serverSeed: string;
  joinCost: number;
}

export function BattleHeader({
  isCrazyMode,
  battleMode,
  isFastSpin,
  isGoldenSpin,
  isPrivate,
  createdAt,
  battleId,
  eosBlockId,
  serverSeed,
  joinCost,
}: BattleHeaderProps) {
  const [showTooltip, setShowTooltip] = useState(false);
  const { openModal } = useModal(EModalType.PROVABLY_FAIR);

  function handleCopyLink() {
    navigator.clipboard.writeText(window.location.href);
    setShowTooltip(true);
    setTimeout(() => setShowTooltip(false), 2000);
  }

  return (
    <div className="relative flex w-full flex-col justify-between gap-0 rounded-md">
      <div className=" flex w-full items-center justify-between ">
        <div className="relative z-10 flex items-center justify-between">
          <Link href="/battles/" className="relative">
            <Button
              variant="ghost"
              className="relative px-0 font-semibold transition-all duration-300 ease-in-out hover:px-3"
            >
              <ChevronLeft className="size-5" />
              Back
            </Button>
          </Link>
        </div>

        <div className="rihgt-0 flex w-full items-center    justify-end  gap-1">
          <div className="relative">
            <Button variant="ghost" size="icon" onClick={handleCopyLink}>
              <LinkIcon className="size-5" />
            </Button>
            {showTooltip && (
              <div className="absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md bg-gray-b px-3 py-1.5 text-sm font-medium text-white shadow-lg backdrop-blur-sm after:absolute after:left-1/2 after:top-full after:-translate-x-1/2 after:border-8 after:border-transparent after:border-t-gray-b">
                Link copied
              </div>
            )}
          </div>
          <VolumeSlider
            className="!relative !w-auto "
            sliderClassName="right-0"
            left
          />
          <Button
            variant="ghost"
            size="icon"
            className="relative !px-0 duration-300 ease-in-out hover:px-3"
            onClick={() =>
              openModal({
                id: battleId,
                game: "Case Battle",
                eosBlockId: eosBlockId,
                serverSeed: serverSeed,

                timestampCreatedAt: createdAt,
              })
            }
          >
            <Safety className="" />
          </Button>
        </div>
      </div>
      <div className="mt-5 flex w-full items-center justify-between">
        <div className="flex w-max flex-col justify-center gap-3">
          <span className="flex items-center gap-2 text-sm font-medium text-light-2">
            <CaseIcon className="size-4" />
            Battle Cost
          </span>
          <div className="flex items-center gap-1 text-sm font-bold text-white">
            {/* <Coin className="size-3 md:size-3.5" /> */}
            <Image
              src="/icons/coin.svg"
              alt=""
              className="size-3 md:size-3.5"
              width={16}
              height={16}
            />

            {joinCost}
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 text-sm font-medium">
          {isPrivate && (
            <div className="flex size-8 items-center justify-center rounded-full bg-red-4 px-2 py-1">
              <TierLocked className="size-4 text-red-1" />
            </div>
          )}
          {isGoldenSpin && (
            <div className="flex size-8 items-center justify-center rounded-full bg-yellow-4 p-2">
              <Logo className="size-4 text-yellow-2" />
            </div>
          )}
          {isFastSpin && (
            <div className="flex size-8 items-center justify-center rounded-full bg-yellow-4 p-2">
              <Bolt className="fill-yellow-2 text-yellow-2" />
            </div>
          )}
          {isCrazyMode && (
            <div className="flex h-8 items-center justify-center gap-1.5 rounded-full bg-[#38325A] px-3  py-2 text-purple-2">
              <BattleCursed className="size-4" />
              Cursed
            </div>
          )}
          {battleMode === EBattleMode.TERMINAL && (
            <div className="flex h-8 items-center justify-center gap-1 rounded-full bg-yellow-4 px-3 py-2 text-yellow-2">
              <Warning className="size-4" />
              Terminal
            </div>
          )}
          {battleMode === EBattleMode.JACKPOT && (
            <div className="flex h-8 items-center justify-center gap-1.5 rounded-full bg-green-4 px-3 py-2 text-green-1">
              <Clover className="size-4" />
              Jackpot
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
