import { Checkbox } from "@headlessui/react";
import { Trans } from "@lingui/react/macro";
import { CheckIcon, ChevronLeft } from "lucide-react";
import Image from "next/image";
import React, { useState } from "react";

import type { ProfileUser } from "@/features/user/types";
import CoinIcon from "@/icons/coin.svg";
import { cn } from "@/lib/utils";
import { XpToLevel } from "@/utils/xp-to-level";

import { LevelArea } from "../level-area";
import { Button } from "../ui/button";
import DashedWarningBox from "../ui/dashed-warning-box";
import UserAvatar from "../user-avatar";

interface TipModalConfirmProps {
  receiverProfile?: ProfileUser;
  onConfirm: () => void;
  onBack: () => void;
  amount: string;
}

function TipModalConfirm({
  receiverProfile,
  amount,
  onConfirm,
  onBack,
}: TipModalConfirmProps) {
  const [tipCheckboxChecked, setTipCheckboxChecked] = useState<boolean>(false);

  if (!receiverProfile) return null;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-8">
        <div className="flex flex-col gap-3">
          <span className="text-xs font-semibold text-light-4">
            <Trans id="tip.modal.confirmation_user">User</Trans>
          </span>
          <div className="flex h-6 w-full items-center gap-2">
            {receiverProfile.avatar ? (
              <div className="flex items-center gap-2">
                <UserAvatar
                  imageSrc={receiverProfile.avatar}
                  alt={receiverProfile.username}
                  size={24}
                  rounded="md"
                  className="bg-dark-2 text-light-1"
                />
                <LevelArea
                  level={XpToLevel(receiverProfile.currentLevel?.xp || 0)}
                  rank={receiverProfile.currentLevel?.tier}
                  role={receiverProfile.role}
                  size={"sm"}
                />
              </div>
            ) : (
              <div className="relative flex size-10 items-center justify-center rounded-xl border-2 border-primary bg-dark-3 text-sm font-bold uppercase text-primary">
                {receiverProfile.username?.charAt(0) ?? "?"}
              </div>
            )}
            <span className="font-medium text-light-1">
              {receiverProfile.username ?? (
                <Trans id="tip.modal.confirmation_unknown">Unknown</Trans>
              )}
            </span>
          </div>
        </div>

        <div className="flex h-full flex-col justify-between gap-3">
          <span className="text-xs font-semibold text-light-4">
            <Trans id="tip.modal.confirmation_amount">Tip Amount</Trans>
          </span>

          <div className="flex h-6 items-center gap-2">
            <CoinIcon className="size-4" />
            <div className="text-md  font-bold text-light-1">{amount}</div>
          </div>
        </div>
      </div>

      <DashedWarningBox
        type="warning"
        variant="new"
        message={
          <Trans id="tip.modal.confirmation_warning">
            Never send a tip to someone you don&rsquo;t know as it could be a
            scam.
          </Trans>
        }
      />

      <div className="flex items-center gap-2">
        <Checkbox
          id="tip.confirmation.checkbox"
          className={cn(
            "size-3 cursor-pointer rounded-sm flex items-center justify-center bg-light-3",
            tipCheckboxChecked && "bg-primary",
          )}
          checked={tipCheckboxChecked}
          onChange={setTipCheckboxChecked}
        >
          {tipCheckboxChecked && <CheckIcon className="size-2 text-black" />}
        </Checkbox>
        <div
          className={cn(
            "text-sm font-medium text-light-3 cursor-pointer",
            tipCheckboxChecked && "text-light-1",
          )}
          onClick={() => setTipCheckboxChecked(!tipCheckboxChecked)}
        >
          <Trans id="tip.modal.confirmation_checkbox">
            I acknowledge the risks and that tips are non-reversable
          </Trans>
        </div>
      </div>

      <div className="flex items-center justify-between gap-4">
        <Button
          variant={"link"}
          className="h-full w-20"
          onClick={onBack}
          size={"sm"}
        >
          <ChevronLeft />
          <Trans id="tip.modal.confirmation.back">Back</Trans>
        </Button>

        <div className="flex h-full items-center sm:mb-2 sm:h-10">
          <Button
            className="h-full w-fit px-5"
            variant={"green"}
            onClick={onConfirm}
            disabled={!tipCheckboxChecked}
          >
            <Trans id="tip.modal.confirmation.confirm">Confirm Tip</Trans>
          </Button>
        </div>
      </div>
    </div>
  );
}

export default TipModalConfirm;
