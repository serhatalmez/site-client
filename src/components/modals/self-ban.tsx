"use client";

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
import { useModalStore } from "@/features/modal/store";
import { EModalType } from "@/features/modal/types";

const SelfBan = () => {
  const { openedModals, toggleModal } = useModalStore(
    useShallow((state) => ({
      openedModals: state.openedModals,
      toggleModal: state.toggleModal,
    })),
  );
  const { selfBan } = useAppStore(
    useShallow((state) => ({
      selfBan: state.selfBan,
    })),
  );
  const [isLoading, setIsLoading] = useState(true);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    if (!openedModals.SELFBAN) return;

    const fetchData = async () => {
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
      }, 1000); // Simulate loading
    };

    fetchData();
  }, [openedModals.SELFBAN]);

  const handleConfirm = async () => {
    if (duration <= 0) return;

    await selfBan(duration);
    toggleModal(EModalType.SELFBAN, "close");
    toast.success(`You have been self-banned for ${duration} days.`);
  };

  const durationOptions = Array.from({ length: 30 }, (_, i) => i + 1);

  return (
    <div className="fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2">
      <Modal
        className="!h-[250px] !min-h-0 !w-[440px] overflow-hidden rounded-lg border border-gray-main bg-gray-main"
        isOpen={openedModals.SELFBAN === true}
        onClose={() => toggleModal(EModalType.SELFBAN, "close")}
        disableXButton
        title={
          <div className="w-full border-b border-gray-main pb-4">
            <div className="flex h-8 w-full items-center">
              <div className="flex h-4 items-center gap-2 whitespace-nowrap">
                <Hammer className="size-4 text-red-500" />
                <span className="text-sm font-normal text-white">Self Ban</span>
              </div>
            </div>
          </div>
        }
      >
        <div className="flex size-full flex-col px-3 pb-3 pt-4">
          <div className="flex w-full flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-normal text-white opacity-50">
                Select Ban Duration
              </span>
              <div className="w-40">
                <Select onValueChange={(value) => setDuration(Number(value))}>
                  <SelectTrigger className="h-8 border border-gray-17 bg-gray-main text-xs font-normal text-white">
                    <SelectValue placeholder="Select days" />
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
              <span className="text-xs font-normal text-white opacity-50">
                Max 30 days
              </span>
            </div>

            <Button
              className="shadow-red mt-2 w-full bg-red-500 p-3 text-xs font-normal text-white hover:bg-red-600"
              onClick={handleConfirm}
              disabled={duration <= 0}
            >
              <Hammer className="mr-2" />
              Confirm Self Ban
            </Button>

            <div className="mt-4">
              <p className="text-xs font-normal leading-3 text-gray-t">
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

export { SelfBan };
