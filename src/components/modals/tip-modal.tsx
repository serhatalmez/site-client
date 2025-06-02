"use client";

import { useMutation, useQuery } from "@tanstack/react-query";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useShallow } from "zustand/react/shallow";

import { Modal } from "@/components/modal";
import { useAppStore } from "@/features/app/store";
import { EModalType } from "@/features/modal/types";
import { fetchUserByUserId } from "@/features/user/domain";
import type { IProfileUser } from "@/features/user/types";
import { tipUser } from "@/features/wallet/domain";
import { useModal } from "@/hooks/useModal";
import TipRainIcon from "@/icons/tip-rain.svg";

import TipModalConfirm from "./tip-modal-confirm";
import TipModalInput from "./tip-modal-input";

export default function TipModal() {
  const tipUserModal = useModal(EModalType.TIP_USER);
  const [tipAmount, setTipAmount] = useState("");
  const [playerIdOrUid, setPlayerIdOrUid] = useState("");

  const [tipCheckboxChecked, setTipCheckboxChecked] = useState(false);

  const [tipeeProfile, setTipeeProfile] = useState<IProfileUser | undefined>(
    undefined,
  );

  const [openConfirmation, setOpenConfirmation] = useState(false);

  useEffect(() => {
    if (
      tipUserModal?.isOpen &&
      tipUserModal.data &&
      tipUserModal.data.userIdentifier &&
      me
    ) {
      if (
        tipUserModal.data.userIdentifier === me.id ||
        tipUserModal.data.userIdentifier === me.steamId ||
        tipUserModal.data.userIdentifier === me.username
      ) {
        toast.error("You can't tip yourself");
        tipUserModal.closeModal();
      }
      setPlayerIdOrUid(tipUserModal.data.userIdentifier);
    }
  }, [tipUserModal, playerIdOrUid]);

  const { me } = useAppStore(
    useShallow((state) => ({
      me: state.me,
    })),
  );

  const tipUserMutation = useMutation({
    mutationFn: async () => {
      return tipUser({
        userIdentifier: playerIdOrUid,
        amount: parseFloat(tipAmount),
      });
    },
    onSuccess: () => {
      setTipAmount("");
      tipUserModal.closeModal();
    },
  });

  const { data: userProfile, refetch: fetchUserProfile } = useQuery({
    queryKey: ["GET_PROFILE", playerIdOrUid],
    queryFn: () => fetchUserByUserId(playerIdOrUid),
    enabled: false,
  });

  async function handleTipClick() {
    const { data } = await fetchUserProfile();

    if (data?.data) {
      setTipeeProfile(data.data);
      setOpenConfirmation(true);
    } else {
      toast.error("User not found");
    }
  }

  function handleConfirmTip() {
    if (tipCheckboxChecked === false) return;
    tipUserMutation.mutate();
  }

  useEffect(() => {
    if (!tipUserModal.isOpen) {
      setTipAmount("");
      setPlayerIdOrUid("");
      setTipeeProfile(undefined);
      setOpenConfirmation(false);
      setTipCheckboxChecked(false);
    }
  }, [tipUserModal.isOpen]);

  if (!me) return null;

  return (
    <Modal
      className="h-[520px] w-[574px] overflow-hidden bg-dark-1 md:min-h-[282px]"
      isOpen={tipUserModal.isOpen}
      onClose={tipUserModal.closeModal}
      title={"Send Tip"}
      titleIcon={<TipRainIcon className="size-5 !text-light-3" />}
    >
      {!openConfirmation ? (
        <TipModalInput
          handleTip={handleTipClick}
          playerIdOrUid={playerIdOrUid}
          setPlayerIdOrUid={setPlayerIdOrUid}
          tipAmount={tipAmount}
          setTipAmount={setTipAmount}
        />
      ) : (
        <TipModalConfirm
          tipeeProfile={tipeeProfile}
          amount={tipAmount}
          onBack={() => setOpenConfirmation(false)}
          onConfirm={handleConfirmTip}
          tipCheckboxChecked={tipCheckboxChecked}
          setTipCheckboxChecked={setTipCheckboxChecked}
        />
      )}
    </Modal>
  );
}
