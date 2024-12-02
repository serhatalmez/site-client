import Image from "next/image";
import React from "react";

import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";
import { useModalContext } from "@/contexts/ModalContext";
import { EModalType } from "@/contexts/ModalContext/constants";
import { useProfileContext } from "@/contexts/ProfileContext";
import { EKYCLevel, EKYCStatus } from "@/features/profile/constants";

const Verification: React.FC = () => {
  const { toggleModal } = useModalContext();
  const { getSumsubToken, kycStatus } = useProfileContext();

  let level = EKYCLevel.LEVEL_1;

  if (kycStatus?.status === EKYCStatus.APPROVED) {
    if (kycStatus?.levelName === EKYCLevel.LEVEL_1) {
      level = EKYCLevel.LEVEL_2;
    }

    if (kycStatus?.levelName === EKYCLevel.LEVEL_2) {
      level = EKYCLevel.LEVEL_3;
    }

    if (kycStatus?.levelName === EKYCLevel.LEVEL_3) {
      level = EKYCLevel.NONE;
    }
  }

  const openKYCModal = async () => {
    const token = await getSumsubToken(level);

    toggleModal(EModalType.KYC, "open", { token });
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="box-border flex size-full h-48 items-center gap-4 rounded-md border border-gray-secondary bg-gray-main">
        <div className="flex w-1/2 flex-col items-start justify-between px-6">
          <span className="text-4xl font-bold text-white">Free Play</span>
          <span className="text-4xl font-bold text-white/50">
            With Verification
          </span>
        </div>
        <div className="flex h-full w-1/2 items-center justify-end">
          <div className="relative flex size-full items-center justify-end">
            <Image
              src="/assets/v2/KYC.webp"
              alt="Verification"
              fill
              className="object-contain object-right"
            />
          </div>
        </div>
      </div>
      <div className="box-border flex size-full items-center justify-between gap-4">
        <div className="flex h-32 w-full items-center gap-4 rounded-md border border-gray-secondary bg-gray-main px-4">
          <div className="flex h-full items-center justify-center">
            <Icons.Unlocked className="size-10" />
          </div>
          <div className="flex h-full flex-col items-start justify-center">
            <div className="text-white">Unlock Rain</div>
            <div className="text-white/50">
              You will be able to join the rain. The rain is a feature where you
              can win free coins.
            </div>
          </div>
        </div>
        <div className="flex h-32 w-full items-center gap-4 rounded-md border border-gray-secondary bg-gray-main px-4">
          <div className="flex h-full items-center justify-center">
            <Icons.TicketYellow className="size-10" />
          </div>
          <div className="flex h-full flex-col items-start justify-center">
            <div className="text-white">Free raffle tickets</div>
            <div className="text-white/50">
              You will win free raffle tickets. Refer to the raffle page for
              more information.
            </div>
          </div>
        </div>
        <div className="flex h-32 w-full items-center gap-4 rounded-md border border-gray-secondary bg-gray-main px-4">
          <div className="flex h-full items-center justify-center">
            <Icons.CoinsDollar className="size-10" />
          </div>
          <div className="flex h-full flex-col items-start justify-center">
            <div className="text-white">VIP Rewards</div>
            <div className="text-white/50">
              You will be able to tip other users, and get tipped.
            </div>
          </div>
        </div>
      </div>
      <div className="box-border flex size-full flex-col items-center gap-4 rounded-md border border-gray-secondary bg-gray-main p-4">
        <div className="flex w-full items-center justify-between">
          <div className="flex items-center justify-center gap-3">
            <span className="font-medium">KYC Verification</span>
          </div>
        </div>
        <div className="h-px w-full bg-gray-17" />
        <div className="flex w-full items-center">
          <span className="text-white/50">
            All verification checks and documents are stored by our verification
            partner, Sumsub.com. All verifications and documents are analyzed by
            Sumsub.com and in some, rare cases, an employee from CSGOLD will
            manually check them. CSGOLD or Sumsub.com will never sell your data.
          </span>
        </div>
        <div className="flex w-full items-center">
          <div className="flex w-40 justify-end">
            <Button className="w-full font-bold" onClick={() => openKYCModal()}>
              Start Verification
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Verification;
