"use client";

import React from "react";
import { useShallow } from "zustand/react/shallow";

import { Button } from "@/components/ui/button";
import { useModalStore } from "@/features/modal/store";
import { EModalType } from "@/features/modal/types";
const Safety: React.FC = () => {
  const { toggleModal } = useModalStore(
    useShallow((state) => ({
      toggleModal: state.toggleModal,
    })),
  );
  return (
    <div className="mb-12 box-border flex size-full flex-col items-center gap-4 rounded-md border border-gray-secondary bg-gray-main p-4">
      <div className="flex w-full items-center justify-between">
        <div className="flex items-center justify-center gap-3">
          <span className="font-medium">User Safety</span>
        </div>
      </div>
      <div className="h-px w-full bg-gray-17" />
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
            onClick={() => toggleModal(EModalType.SELFBAN, "open")}
          >
            Apply
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Safety;
