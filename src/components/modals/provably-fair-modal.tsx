"use client";

import { Check, Copy, Info } from "lucide-react";
import React from "react";

import { Modal } from "@/components/modal";
import { EModalType } from "@/contexts/ModalContext";
import { useModal } from "@/hooks/useModal";

import { Label } from "../ui/label";

const ProvablyFairModal = () => {
  const { isOpen, closeModal, data } = useModal(EModalType.PROVABLY_FAIR);
  const [copiedField, setCopiedField] = React.useState<string | null>(null);

  const formatDate = (date: string) => {
    return new Date(date).toLocaleString();
  };

  const handleCopy = async (text: string, field: string) => {
    if (!text) return;
    await navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const CopyableField = ({ text, label }: { text: string; label: string }) => (
    <div className="group flex items-center justify-between gap-2">
      <p className="break-all text-sm text-foreground">
        {text || "Not available"}
      </p>
      <button
        onClick={() => handleCopy(text, label)}
        className="text-gray-t flex items-center justify-center rounded p-1 hover:text-white-b"
        disabled={!text}
      >
        {copiedField === label ? (
          <Check className="size-4" />
        ) : (
          <Copy className="size-4" />
        )}
      </button>
    </div>
  );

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
