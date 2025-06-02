import { Checkbox } from "@headlessui/react";
import { ChevronLeft } from "lucide-react";
import Image from "next/image";
import React from "react";

import type { IProfileUser } from "@/features/user/types";
import CheckIcon from "@/icons/check.svg";
import CoinIcon from "@/icons/coin.svg";
import { cn } from "@/lib/utils";
import type { LevelInfo } from "@/types/level";
import { XpToLevel } from "@/utils/xp-to-level";

import { LevelArea } from "../level-area";
import { Button } from "../ui/button";
import DashedWarningBox from "../ui/dashed-warning-box";

interface TipModalConfirmProps {
  tipeeProfile?: IProfileUser;
  onConfirm: () => void;
  onBack: () => void;
  currentLevel?: LevelInfo;
  tipCheckboxChecked: boolean;
  amount: string;
  setTipCheckboxChecked: React.Dispatch<React.SetStateAction<boolean>>;
}

function TipModalConfirm({
  tipeeProfile,
  amount,
  onConfirm,
  onBack,
  tipCheckboxChecked,
  setTipCheckboxChecked,
}: TipModalConfirmProps) {
  if (!tipeeProfile) return null;
  return (
    <div className="flex flex-col  gap-8">
      <div className="flex flex-col  gap-4">
        <span className="text-sm font-medium text-light-3">User</span>
        <div className="flex h-6 w-full items-center gap-2">
          {tipeeProfile.avatar ? (
            <Image
              width={24}
              height={24}
              src={tipeeProfile.avatar}
              alt="User Avatar"
              className="size-6 rounded-md"
            />
          ) : (
            <div className="relative flex size-10 items-center justify-center rounded-xl border-2 border-yellow-2 bg-dark-3 text-sm font-bold uppercase text-yellow-2">
              {tipeeProfile.username?.charAt(0) ?? "?"}
            </div>
          )}
          <span className="font-medium text-light-1">
            {tipeeProfile.username ?? "Unknown"}
          </span>
          <LevelArea
            level={XpToLevel(tipeeProfile.currentLevel?.XP || 0)}
            rank={tipeeProfile.currentLevel?.Tier}
            role={tipeeProfile.role}
            useRank
            size={"sm"}
          />
        </div>
      </div>

      <div className="flex flex-col  gap-2">
        <span className="text-sm font-medium text-light-3">Tip Amount</span>

        <div className="flex items-center gap-2">
          <CoinIcon className="size-4" />
          <div className="text-md  font-bold text-light-1">{amount}</div>
        </div>
      </div>

      <DashedWarningBox
        type="warning"
        message={
          "Never send a tip to someone you don't know as it could be a scam."
        }
      />

      <div className="flex items-center gap-2">
        <Checkbox
          id="tip-amount"
          className={cn(
            "size-3 cursor-pointer rounded flex items-center justify-center bg-light-3",
            tipCheckboxChecked && "bg-yellow-2",
          )}
          checked={tipCheckboxChecked}
          onChange={setTipCheckboxChecked}
        >
          {tipCheckboxChecked && <CheckIcon className="size-4 text-black" />}
        </Checkbox>
        <div
          className={cn(
            "text-sm font-medium text-light-3 cursor-pointer",
            tipCheckboxChecked && "text-light-1",
          )}
          onClick={() => setTipCheckboxChecked(!tipCheckboxChecked)}
        >
          I acknowledge the risks and that tips are non-reversable
        </div>
      </div>

      <div className="flex items-center justify-between gap-4">
        <Button
          variant={"ghost"}
          className="h-full w-20"
          onClick={onBack}
          size={"sm"}
        >
          <ChevronLeft />
          Back
        </Button>

        <div className="flex h-full items-center sm:mb-2 sm:h-10">
          <Button
            className="size-full"
            variant={"green"}
            onClick={onConfirm}
            disabled={!tipCheckboxChecked}
          >
            Confirm Tip
          </Button>
        </div>
      </div>
    </div>
  );
}

export default TipModalConfirm;
