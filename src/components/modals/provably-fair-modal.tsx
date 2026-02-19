"use client";

import { Trans } from "@lingui/react/macro";
import { useQuery } from "@tanstack/react-query";
import React, { useEffect } from "react";

import { Modal } from "@/components/modal";
import { getClientSeedPair } from "@/features/fairness/domains";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import { useRouter } from "next/navigation";

import { u } from "motion/react-m";
import CopyableField from "../copyable-field";
import { Label } from "../ui/label";

function ProvablyFairModal() {
  const { isOpen, closeModal, data } = useModal(EModalType.PROVABLY_FAIR);
  const router = useRouter();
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

  const redirectToProvablyFair = () => {
    router.push("/provably-fair");
    closeModal();
  };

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
        {seedPair?.data ? (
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
        ) : (
          <>
            {!data.data?.id && (
              <div className="flex flex-col items-center justify-center h-16 gap-2 my-2">
                <span className="text-light-4 text-sm text-center font-medium">
                  <Trans id="provably-fair-modal.no_data">
                    No provably fair data available, if you're a visitor, try
                    logging in and checking again.
                  </Trans>
                </span>
                <p className="text-light-4 text-sm text-center font-medium">
                  You can also check out our{" "}
                  <span
                    className="text-light-2 underline cursor-pointer"
                    onClick={redirectToProvablyFair}
                  >
                    Provably Fair
                  </span>{" "}
                  page for more information on how our provably fair system
                  works.
                </p>
              </div>
            )}
          </>
        )}

        <div className="flex flex-col gap-4 mt-4">
          {data.data?.id && (
            <div className="group flex flex-col gap-3">
              <Label className="text-light-4 text-xs font-semibold">
                {data?.game || "Game"} ID
              </Label>
              <div className="p-4 bg-dark-2 rounded-lg">
                <CopyableField text={data.data.id} label="coinflipId" />
              </div>
            </div>
          )}

          {data.data?.eosBlockId && (
            <div className="group flex flex-col gap-3">
              <Label className="text-light-4 text-xs font-semibold">
                EOS Block ID
              </Label>
              <div className="p-4 bg-dark-2 rounded-lg">
                <CopyableField
                  text={data.data.eosBlockId.toString()}
                  label="blockId"
                />
              </div>
            </div>
          )}

          {data.data?.serverSeed && (
            <div className="group flex flex-col gap-3">
              <Label className="text-light-4 text-xs font-semibold">
                Server Seed
              </Label>
              <div className="p-4 bg-dark-2 rounded-lg">
                <CopyableField text={data.data.serverSeed} label="serverSeed" />
              </div>
            </div>
          )}

          {data.data?.showPbSeed && data.data?.publicSeed && (
            <div className="group flex flex-col gap-3">
              <Label className="text-light-4 text-xs font-semibold">
                Public Seed
              </Label>
              <div className="p-4 bg-dark-2 rounded-lg">
                <CopyableField text={data.data.publicSeed} label="publicSeed" />
              </div>
            </div>
          )}

          {data.data?.showCreationTime && (
            <div className="group flex flex-col gap-3">
              <Label className="text-light-4 text-xs font-semibold">
                Created At
              </Label>
              <div className="p-4 bg-dark-2 rounded-lg">
                <CopyableField
                  text={
                    data.data?.timestampCreatedAt
                      ? formatDate(
                          new Date(
                            data.data.timestampCreatedAt * 1000,
                          ).toISOString(),
                        )
                      : ""
                  }
                  label="createdAt"
                />{" "}
              </div>
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
}

export default ProvablyFairModal;
