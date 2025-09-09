"use client";

import { Trans } from "@lingui/react/macro";
import { Hammer } from "lucide-react";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useShallow } from "zustand/react/shallow";

import { Modal } from "@/components/modal";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAppStore } from "@/features/app/store";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";

const SelfBan = () => {
  const { isOpen, closeModal } = useModal(EModalType.SELFBAN);
  const { selfBan } = useAppStore(
    useShallow((state) => ({
      selfBan: state.selfBan,
    })),
  );
  const [isLoading, setIsLoading] = useState(true);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    if (!selfBan) return;

    const fetchData = async () => {
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
      }, 1000); // Simulate loading
    };

    fetchData();
  }, [selfBan]);

  const handleConfirm = async () => {
    if (duration <= 0) return;

    await selfBan(duration);
    closeModal();
    toast.success(`You have been self-banned for ${duration} days.`);
  };

  const durationOptions = Array.from({ length: 30 }, (_, i) => i + 1);

  return (
    <div className="fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2">
      <Modal
        className="overflow-hidden rounded-lg border border-dark-4 bg-dark-4 md:max-w-[440px]"
        isOpen={isOpen}
        onClose={closeModal}
        title={"Self Ban"}
      >
        <div className="flex size-full flex-col">
          <div className="flex w-full flex-col gap-2">
            <div className="flex w-full flex-col items-start justify-between gap-1">
              <span className="text-sm font-normal text-white ">
                Select Ban Duration
              </span>
              <div className="w-full">
                <Select onValueChange={(value) => setDuration(Number(value))}>
                  <SelectTrigger className="h-10  bg-dark-2 font-normal text-white shadow-dark-2-box">
                    <SelectValue
                      placeholder={<Trans id="select.days">Select days</Trans>}
                    />
                  </SelectTrigger>
                  <SelectContent>
                    {durationOptions.map((days) => (
                      <SelectItem key={days} value={days.toString()}>
                        {days} {days === 1 ? "day" : "days"}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <span className="mt-1 text-xs font-normal text-foreground">
                Max 30 days
              </span>
            </div>

            <Button
              className="mt-1 w-full"
              onClick={handleConfirm}
              disabled={duration <= 0}
            >
              <Hammer />
              Confirm Self Ban
            </Button>

            <div className="mt-1">
              <p className="text-xs font-normal text-foreground">
                Once confirmed, you will be unable to access your account until
                the selected time period ends. This action cannot be undone.
              </p>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default SelfBan;
