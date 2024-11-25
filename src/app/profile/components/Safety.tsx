import React, { useState } from "react";

import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { useModalContext } from "@/contexts/ModalContext";
import { EModalType } from "@/contexts/ModalContext/constants";
const Safety: React.FC = () => {
  const { toggleModal } = useModalContext();
  const [withdrawLock, setWithdrawLock] = useState(false);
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
        <div className="flex w-1/4 justify-end">
          <Switch
            checked={withdrawLock}
            onCheckedChange={() => setWithdrawLock(!withdrawLock)}
          />
        </div>
      </div>
      <div className="flex w-full items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-white/50">Take a Break</span>
        </div>
        <div className="flex w-24 justify-end">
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
