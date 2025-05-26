"use client";

import React from "react";
import toast from "react-hot-toast";
import { FaLock } from "react-icons/fa";
import { useShallow } from "zustand/react/shallow";

import { Button } from "@/components/ui/button";
import { useDeviceSize } from "@/features/app/hooks/useMobile";
import { useAppStore } from "@/features/app/store";
import { PROFILE_WITHDRAW_LOCK_TIMES } from "@/features/profile/constants";
import Time from "@/icons/clock.svg";

import ProfileButtonItem from "./profile-button-item";
const Safety: React.FC = () => {
  const { isMobile } = useDeviceSize();

  const { selfBan } = useAppStore(
    useShallow((state) => ({
      selfBan: state.selfBan,
    })),
  );
  const [selectedTime, setSelectedTime] = React.useState<number>(0);

  const handleConfirm = async () => {
    if (selectedTime <= 0) return;

    await selfBan(selectedTime);
    toast.success(`You have been self-banned for ${selectedTime} days.`);
  };

  return (
    <div className="flex w-full flex-col gap-6 rounded-lg bg-dark-2 p-6">
      <span className="text-sm font-semibold text-light-3">Statistics</span>
      <div className="flex w-full flex-col gap-2">
        <ProfileButtonItem
          title="Take Time Off"
          description="Restrict your account temporarily if you feel like you need a
              break"
          icon={<Time className="size-3.5 text-light-2" />}
          contentClassName="max-md:w-full"
          className="max-md:flex-col max-md:items-start"
          content={
            <Button
              variant="secondary"
              size="lg"
              className="px-6 max-md:w-full"
            >
              Coming soon
            </Button>
          }
          isActive={false}
        />
        <ProfileButtonItem
          title="Cashier Lock"
          description="Lock your deposits and withdraws for a limited time"
          icon={<FaLock className="size-3 text-light-2" />}
          contentClassName="max-md:w-full"
          className="max-md:flex-col max-md:items-start"
          content={
            <div className="flex items-center gap-2 max-md:w-full max-md:flex-col">
              <div className="flex items-center gap-0.5 rounded-md bg-dark-3 p-0.5 max-md:w-full">
                {PROFILE_WITHDRAW_LOCK_TIMES.map((item) => (
                  <Button
                    variant={selectedTime === item.value ? "default" : "ghost"}
                    key={item.value}
                    className="!w-full max-md:p-0"
                    onClick={() => setSelectedTime(item.value)}
                  >
                    {item.label}
                  </Button>
                ))}
              </div>
              <Button
                size="lg"
                className="px-6 max-md:w-full"
                onClick={handleConfirm}
              >
                Lock
              </Button>
            </div>
          }
          isActive={false}
        />
      </div>
    </div>
  );
};

export default Safety;
