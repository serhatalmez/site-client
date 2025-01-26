"use client";

import { Check, Clock, Copy, Info, Wallet } from "lucide-react";
import React from "react";

import { Modal } from "@/components/modal";
import { Icons } from "@/constants/icons";
import { EModalType } from "@/contexts/ModalContext";
import { useModal } from "@/hooks/useModal";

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
      <p className="text-gray-t break-all text-sm">{text || "Not available"}</p>
      <button
        onClick={() => handleCopy(text, label)}
        className="text-gray-t flex items-center justify-center rounded-md p-1 hover:text-white-b"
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
      title={
        <div className="flex items-center gap-3">
          <div className="rounded-md bg-gold-main p-2">
            <Info className="size-5 text-dark-main" />
          </div>
          <h3 className="text-lg font-bold text-white-b">
            {data?.game || "Game"} Information
          </h3>
        </div>
      }
    >
      <div className="space-y-4 p-4">
        {/* Battle ID and Block ID */}
        <div className="grid grid-cols-1 gap-3">
          <div className="rounded-md border border-gray-secondary bg-dark-secondary p-4">
            <div className="mb-2 flex items-center gap-2">
              <Icons.Battles className="size-4 text-gold-main" />
              <span className="text-sm font-medium text-gold-main">
                {data?.game || "Game"} ID
              </span>
            </div>
            <CopyableField text={data?.id || ""} label="coinflipId" />
          </div>

          <div className="rounded-md border border-gray-secondary bg-dark-secondary p-4">
            <div className="mb-2 flex items-center gap-2">
              <Wallet className="size-4 text-gold-main" />
              <span className="text-sm font-medium text-gold-main">
                EOS Block ID
              </span>
            </div>
            <CopyableField
              text={
                data?.eosBlockId?.toString() || "Waiting for starting game..."
              }
              label="blockId"
            />
          </div>
        </div>

        {/* Seeds */}
        <div className="rounded-md border border-gray-secondary bg-dark-secondary p-4">
          <h4 className="mb-3 text-sm font-medium text-gold-main">
            Verification Seeds
          </h4>
          <div className="space-y-3">
            <div className="group">
              <p className="text-gray-t text-xs">Server Seed</p>
              <CopyableField
                text={data?.serverSeed || "Waiting for game to start"}
                label="serverSeed"
              />
            </div>
            {data?.showPbSeed && (
              <div className="group">
                <p className="text-gray-t text-xs">Public Seed</p>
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
          <div className="rounded-md border border-gray-secondary bg-dark-secondary p-4">
            <div className="flex items-center gap-2">
              <Clock className="size-4 text-gold-main" />
              <span className="text-sm font-medium text-gold-main">
                Created At
              </span>
            </div>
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
