"use client";

import { Trans } from "@lingui/react/macro";
import { useQuery } from "@tanstack/react-query";
import React, { useEffect } from "react";

import { Modal } from "@/components/modal";
import { getClientSeedPair } from "@/features/fairness/domains";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";

import CopyableField from "../copyable-field";
import { Label } from "../ui/label";

function ProvablyFairModal() {
  const { isOpen, closeModal, data } = useModal(EModalType.PROVABLY_FAIR);

  const formatDate = (date: string) => {
    return new Date(date).toLocaleString();
  };
  const { data: seedPair, refetch } = useQuery({
    queryKey: [],
    queryFn: getClientSeedPair,
    enabled: data?.callSeedPair,
  });

  useEffect(() => {
    if (data?.callSeedPair) {
      refetch();
    }
  }, [data?.callSeedPair, refetch]);

  // Return null if modal should not be shown
  if (!isOpen) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={closeModal}
      // titleIcon={<Info className="size-5 text-dark-4" />}
      title={
        <>
          <span className="capitalize">
            {data?.game.toLowerCase() || "Game"}{" "}
          </span>
          <Trans id="provably-fair-modal.title">Information</Trans>
        </>
      }
      className="!w-[400px]"
    >
      <div>
        {seedPair?.data && (
          <div>
            <div className="flex flex-col gap-4">
              <div className="group flex flex-col gap-3">
                <Label className="text-light-4 text-xs font-semibold">
                  Client Seed
                </Label>
                <div className="p-4 bg-dark-2 rounded-lg">
                  <CopyableField
                    text={seedPair.data.currentSeed.clientSeed}
                    label="clientSeed"
                  />
                </div>
              </div>
              <div className="group flex flex-col gap-3">
                <Label className="text-light-4 text-xs font-semibold">
                  Server Seed
                </Label>
                <div className="p-4 bg-dark-2 rounded-lg">
                  <CopyableField
                    text={seedPair.data.currentSeed.serverSeed}
                    label="serverSeed"
                  />
                </div>
              </div>
              <div className="group flex flex-col gap-3">
                <Label className="text-light-4 text-xs font-semibold">
                  Nonce
                </Label>
                <div className="p-4 bg-dark-2 rounded-lg">
                  <CopyableField
                    text={seedPair.data.currentSeed.nonce.toString()}
                    label="nonce"
                  />
                </div>
              </div>
              <div className="group flex flex-col gap-3">
                <Label className="text-light-4 text-xs font-semibold">
                  Next Server Seed
                </Label>
                <div className="p-4 bg-dark-2 rounded-lg">
                  <CopyableField
                    text={seedPair.data.nextSeed.serverSeed}
                    label="nextServerSeed"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Battle ID and Block ID */}
        <div className="grid grid-cols-1 gap-4">
          {data?.id && (
            <div className="rounded bg-dark-2 p-4 text-foreground shadow-dark-2-box">
              <Label className="text-white">{data?.game || "Game"} ID</Label>

              <CopyableField text={data.id} label="coinflipId" />
            </div>
          )}

          {data?.eosBlockId && (
            <div className="rounded bg-dark-2 p-4 text-foreground shadow-dark-2-box">
              <Label className="text-white">EOS Block ID</Label>

              <CopyableField
                text={data.eosBlockId.toString()}
                label="blockId"
              />
            </div>
          )}
        </div>

        {/* Seeds */}
        {(data?.serverSeed || data?.showPbSeed) && (
          <div className="rounded bg-dark-2 p-4 text-foreground shadow-dark-2-box">
            <div className="space-y-3">
              {data?.serverSeed && (
                <div className="group">
                  <Label className="text-white">Server Seed</Label>
                  <CopyableField text={data.serverSeed} label="serverSeed" />
                </div>
              )}
              {data?.showPbSeed && data?.publicSeed && (
                <div className="group">
                  <Label className="text-white">Public Seed</Label>
                  <CopyableField text={data.publicSeed} label="publicSeed" />
                </div>
              )}
            </div>
          </div>
        )}

        {/* Timestamp */}
        {data?.showCreationTime && (
          <div className="rounded bg-dark-2 p-4 shadow-dark-2-box">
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
}

export default ProvablyFairModal;
