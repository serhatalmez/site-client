"use client";

import { Trans } from "@lingui/react/macro";
import React from "react";
import toast from "react-hot-toast";
import { FaLock } from "react-icons/fa";
import { useShallow } from "zustand/react/shallow";

import { Button } from "@/components/ui/button";
import { useAppStore } from "@/features/app/store";
import { PROFILE_WITHDRAW_LOCK_TIMES } from "@/features/profile/constants";
import Time from "@/icons/clock.svg";

import ProfileButtonItem from "./profile-button-item";

const Safety: React.FC = () => {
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
      <span className="text-sm font-semibold text-light-3">
        {" "}
        <Trans id="profile.statistics">Statistics</Trans>
      </span>
      <div className="flex w-full flex-col gap-2">
        <ProfileButtonItem
          title={<Trans id="cashier.lock.title">Cashier Lock</Trans>}
          description={
            <Trans id="cashier.lock.description">
              Restrict your account temporarily if you feel like you need a
              break
            </Trans>
          }
          icon={<Time className="size-3.5 text-light-2" />}
          contentClassName="max-md:w-full"
          className="max-md:flex-col max-md:items-start"
          content={
            <Button
              variant="secondary"
              size="lg"
              className="px-6 max-md:w-full"
            >
              <Trans id="profile.comingSoon">Coming soon</Trans>
            </Button>
          }
          isActive={false}
        />

        <ProfileButtonItem
          title={<Trans id="profile.takeTimeOff">Take Time Off</Trans>}
          description={
            <Trans id="profile.takeTimeOffDescription">
              Restrict your account temporarily if you feel like you need a
              break
            </Trans>
          }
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
                <Trans id="profile.lock">Lock</Trans>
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
