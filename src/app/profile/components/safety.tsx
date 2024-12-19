"use client";

import React from "react";

import { Button } from "@/components/ui/button";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
const Safety: React.FC = () => {
  const selfBanModal = useModal(EModalType.SELFBAN);
  return (
    <div className="mb-12 box-border flex size-full flex-col items-center gap-4 rounded-md border border-gray-secondary bg-dark-secondary p-4">
      <div className="flex w-full items-center justify-between">
        <div className="flex items-center justify-center gap-3">
          <span className="font-medium">User Safety</span>
        </div>
      </div>
      <div className="h-px w-full bg-gray-b" />
      <div className="flex w-full items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-white/50">Withdraw Lock</span>
        </div>
        <div className="flex w-32 justify-end">
          <Button variant="secondary" className="w-full">
            Coming soon
          </Button>{" "}
        </div>
      </div>
      <div className="flex w-full items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-white/50">Take a Break</span>
        </div>
        <div className="flex w-32 justify-end">
          <Button
            variant="secondary"
            className="w-full"
            onClick={selfBanModal.openModal}
          >
            Apply
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Safety;
