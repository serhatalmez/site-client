import React, { useState } from "react";

import { Button } from "@/components/ui/button";
import { useModalContext } from "@/contexts/ModalContext";
import { EModalType } from "@/contexts/ModalContext/constants";
import { Switch } from "@/components/ui/switch";
const Safety: React.FC = () => {
  const { toggleModal } = useModalContext();
  const [withdrawLock, setWithdrawLock] = useState(false);
  return (
    <div className="box-border flex flex-col items-center gap-4 p-4 mb-12 border rounded-md size-full border-gray-secondary bg-gray-main">
      <div className="flex items-center justify-between w-full">
        <div className="flex items-center justify-center gap-3">
          <span className="font-medium">User Safety</span>
        </div>
      </div>
      <div className="w-full h-px bg-gray-17" />
      <div className="flex items-center justify-between w-full">
        <div className="flex items-center gap-3">
          <span className="text-white/50">Withdraw Lock</span>
        </div>
        <div className="flex justify-end w-1/4">
          <Switch 
            checked={withdrawLock}
            onCheckedChange={() => setWithdrawLock(!withdrawLock)}
          />
        </div>
      </div>
      <div className="flex items-center justify-between w-full">
        <div className="flex items-center gap-3">
          <span className="text-white/50">Take a Break</span>
        </div>
        <div className="flex justify-end w-24">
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
