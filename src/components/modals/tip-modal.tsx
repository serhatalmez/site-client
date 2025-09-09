"use client";

import { Trans } from "@lingui/react/macro";
import { useMutation } from "@tanstack/react-query";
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

function TipModal() {
  const tipUserModal = useModal(EModalType.TIP_USER);

  const [tipAmount, setTipAmount] = useState("");
  const [receiverProfile, setReceiverProfile] = useState<
    IProfileUser | undefined
  >(undefined);
  const [openConfirmation, setOpenConfirmation] = useState(false);

  const { me } = useAppStore(
    useShallow((state) => ({
      me: state.me,
    })),
  );

  const tipUserMutation = useMutation({
    mutationFn: tipUser,
    onSuccess: () => {
      setTipAmount("");
      tipUserModal.closeModal();
    },
  });

  const { mutate: fetchUserMutation, isPending: fetchUserLoading } =
    useMutation({
      mutationFn: fetchUserByUserId,
      onSuccess: (data) => {
        if (!data.data) return;
        setReceiverProfile(data.data);
      },
    });

  function handleTipUser(userIdentifier: string) {
    if (!me) return;

    if (
      userIdentifier === me.id ||
      userIdentifier === me.steamId ||
      userIdentifier === me.username
    ) {
      toast.error("You can't tip yourself");
      tipUserModal.closeModal();
    }

    if (
      !tipAmount ||
      isNaN(parseFloat(tipAmount)) ||
      parseFloat(tipAmount) <= 0
    ) {
      toast.error("Please enter a valid tip amount");
      return;
    }

    if (parseFloat(tipAmount) > me.wallet?.balance) {
      toast.error("You don't have enough balance to tip this amount");
      return;
    }

    fetchUserMutation(userIdentifier);
    setOpenConfirmation(true);

    return;
  }

  function handleConfirmTip() {
    if (!receiverProfile) return;

    tipUserMutation.mutate({
      amount: parseFloat(tipAmount),
      userId: receiverProfile.id,
    });
  }

  useEffect(() => {
    if (!tipUserModal.isOpen) {
      setTipAmount("");
      setReceiverProfile(undefined);
      setOpenConfirmation(false);
    }
  }, [tipUserModal.isOpen]);

  if (!me) return null;

  return (
    <Modal
      className="h-[520px] w-[574px] overflow-hidden bg-dark-1 md:min-h-[282px]"
      isOpen={tipUserModal.isOpen}
      onClose={tipUserModal.closeModal}
      title={<Trans id="tip.modal.title">Send Tip</Trans>}
      titleIcon={<TipRainIcon className="size-5 !text-light-3" />}
    >
      {!openConfirmation ? (
        <TipModalInput
          handleTip={handleTipUser}
          tipAmount={tipAmount}
          setTipAmount={setTipAmount}
          loading={fetchUserLoading}
        />
      ) : (
        <TipModalConfirm
          receiverProfile={receiverProfile}
          amount={tipAmount}
          onBack={() => setOpenConfirmation(false)}
          onConfirm={handleConfirmTip}
        />
      )}
    </Modal>
  );
}

export default TipModal;
