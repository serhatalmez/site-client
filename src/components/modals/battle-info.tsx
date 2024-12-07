import { Check, Clock, Copy, Info, Wallet } from "lucide-react";
import React from "react";
import { useShallow } from "zustand/react/shallow";

import { Modal } from "@/components/modal";
import { Icons } from "@/constants/icons";
import { useModalStore } from "@/features/modal/store";
import { EModalType } from "@/features/modal/types";

const BattleInfoModal = () => {
  const { openedModals, toggleModal, data } = useModalStore(
    useShallow((state) => ({
      openedModals: state.openedModals,
      toggleModal: state.toggleModal,
      data: state.data,
    })),
  );
  const battleData = data[EModalType.INFO_BATTLE];
  const [copiedField, setCopiedField] = React.useState<string | null>(null);

  const formatDate = (date: string) => {
    return new Date(date).toLocaleString();
  };

  const handleCopy = async (text: string, field: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const CopyableField = ({ text, label }: { text: string; label: string }) => (
    <div className="group flex items-center justify-between gap-2">
      <p className="break-all text-sm text-gray-t">{text}</p>
      <button
        onClick={() => handleCopy(text, label)}
        className="flex items-center justify-center rounded-md p-1 text-gray-t hover:text-white-b"
      >
        {copiedField === label ? (
          <Check className="size-4" />
        ) : (
          <Copy className="size-4" />
        )}
      </button>
    </div>
  );

  return (
    <Modal
      isOpen={openedModals[EModalType.INFO_BATTLE]}
      onClose={() => toggleModal(EModalType.INFO_BATTLE, "close")}
      title={
        <div className="flex items-center gap-3">
          <div className="rounded-md bg-gold-main p-2">
            <Info className="size-5 text-dark-main" />
          </div>
          <h3 className="text-lg font-bold text-white-b">Battle Information</h3>
        </div>
      }
    >
      <div className="space-y-4 bg-gray-main p-4">
        {/* Battle ID and Block ID */}
        <div className="grid grid-cols-1 gap-3">
          <div className="rounded-md border border-gray-b bg-dark-secondary p-4">
            <div className="mb-2 flex items-center gap-2">
              <Icons.Battles className="size-4 text-gold-main" />
              <span className="text-sm font-medium text-gold-main">
                Battle ID
              </span>
            </div>
            <CopyableField text={battleData.battleId} label="battleId" />
          </div>

          <div className="rounded-md border border-gray-b bg-dark-secondary p-4">
            <div className="mb-2 flex items-center gap-2">
              <Wallet className="size-4 text-gold-main" />
              <span className="text-sm font-medium text-gold-main">
                EOS Block ID
              </span>
            </div>
            <CopyableField
              text={
                battleData.eosBlockId ? battleData.eosBlockId.toString() : ""
              }
              label="blockId"
            />
          </div>
        </div>

        {/* Seeds */}
        <div className="rounded-md border border-gray-b bg-dark-secondary p-4">
          <h4 className="mb-3 text-sm font-medium text-gold-main">
            Verification Seeds
          </h4>
          <div className="space-y-3">
            <div className="group">
              <p className="text-xs text-gray-t">Server Seed</p>
              <CopyableField text={battleData.serverSeed} label="serverSeed" />
            </div>
            <div className="group">
              <p className="text-xs text-gray-t">Public Seed</p>
              <CopyableField
                text={battleData.publicSeed ?? ""}
                label="publicSeed"
              />
            </div>
          </div>
        </div>

        {/* Timestamp */}
        <div className="rounded-md border border-gray-b bg-dark-secondary p-4">
          <div className="flex items-center gap-2">
            <Clock className="size-4 text-gold-main" />
            <span className="text-sm font-medium text-gold-main">
              Created At
            </span>
          </div>
          <CopyableField
            text={battleData.createdAt ? formatDate(battleData.createdAt) : ""}
            label="createdAt"
          />
        </div>
      </div>
    </Modal>
  );
};

export { BattleInfoModal };
