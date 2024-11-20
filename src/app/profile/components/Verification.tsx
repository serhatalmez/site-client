import React from "react";

import { Button } from "@/components/ui/button";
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
        <div className="flex h-full w-1/2 items-center">
          <div className="flex size-full items-center justify-center bg-primary">
            Placeholder for art design
          </div>
        </div>
      </div>
      <div className="box-border flex size-full items-center justify-between gap-4">
        <div className="flex h-32 w-full items-center gap-4 rounded-md border border-gray-secondary bg-gray-main px-4">
          <div className="flex h-full items-center justify-center">
            <div className="size-10 bg-primary"></div>
          </div>
          <div className="flex h-full flex-col items-start justify-center">
            <div className="text-white">Lorem Ipsum</div>
            <div className="text-white/50">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </div>
          </div>
        </div>
        <div className="flex h-32 w-full items-center gap-4 rounded-md border border-gray-secondary bg-gray-main px-4">
          <div className="flex h-full items-center justify-center">
            <div className="size-10 bg-primary"></div>
          </div>
          <div className="flex h-full flex-col items-start justify-center">
            <div className="text-white">Lorem Ipsum</div>
            <div className="text-white/50">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </div>
          </div>
        </div>
        <div className="flex h-32 w-full items-center gap-4 rounded-md border border-gray-secondary bg-gray-main px-4">
          <div className="flex h-full items-center justify-center">
            <div className="size-10 bg-primary"></div>
          </div>
          <div className="flex h-full flex-col items-start justify-center">
            <div className="text-white">Lorem Ipsum</div>
            <div className="text-white/50">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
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
            This step will verify your proof of identify. Identity Cards,
            Passports and Driving Licenses are accepted. This step also required
            live face verification. This verification process will be carried
            out by our verification partner so all data is safely sorted.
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
