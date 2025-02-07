"use client";

import { Info } from "lucide-react";
import React from "react";

import { Modal } from "@/components/modal";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";

import CopyableField from "../copyable-field";
import { Label } from "../ui/label";

const ProvablyFairModal = () => {
  const { isOpen, closeModal, data } = useModal(EModalType.PROVABLY_FAIR);

  const formatDate = (date: string) => {
    return new Date(date).toLocaleString();
  };

  // Return null if modal should not be shown
  if (!isOpen) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={closeModal}
      titleIcon={<Info className="size-5 text-dark-main" />}
      title={`${data?.game || "Game"} Information`}
      className="!w-[400px]"
    >
      <div className="space-y-4">
        {/* Battle ID and Block ID */}
        <div className="grid grid-cols-1 gap-4">
          <div className="rounded bg-dark-secondary p-4 text-foreground shadow-dark-secondary-box">
            <Label className="text-white">{data?.game || "Game"} ID</Label>

            <CopyableField text={data?.id || ""} label="coinflipId" />
          </div>

          <div className="rounded bg-dark-secondary p-4 text-foreground shadow-dark-secondary-box">
            <Label className="text-white">EOS Block ID</Label>

            <CopyableField
              text={
                data?.eosBlockId?.toString() || "Waiting for starting game..."
              }
              label="blockId"
            />
          </div>
        </div>

        {/* Seeds */}
        <div className="rounded bg-dark-secondary p-4 text-foreground shadow-dark-secondary-box">
          <div className="space-y-3">
            <div className="group">
              <Label className="text-white">Server Seed</Label>
              <CopyableField
                text={data?.serverSeed || "Waiting for game to start"}
                label="serverSeed"
              />
            </div>
            {data?.showPbSeed && (
              <div className="group">
                <Label className="text-white">Public Seed</Label>
                <CopyableField
                  text={data?.publicSeed || "Waiting for starting game..."}
                  label="publicSeed"
                />
              </div>
            )}
          </div>
        </div>

        {/* Timestamp */}
        {data?.showCreationTime && (
          <div className="rounded bg-dark-secondary p-4 shadow-dark-secondary-box">
            <Label className="text-white">Created At</Label>

            <CopyableField
              text={
                data?.timestampCreatedAt
                  ? formatDate(
                      new Date(data.timestampCreatedAt * 1000).toISOString(),
                    )
                  : ""
              }
              label="createdAt"
            />
          </div>
        )}
      </div>
    </Modal>
  );
};

export { ProvablyFairModal };
