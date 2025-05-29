"use client";

import { useMutation } from "@tanstack/react-query";
import React, { useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { Modal } from "@/components/modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAppStore } from "@/features/app/store";
import { EModalType } from "@/features/modal/types";
import { changeUsername } from "@/features/profile/domain";
import { useModal } from "@/hooks/useModal";
import { cn } from "@/lib/utils";

export default function ChangeUsernameModal() {
  const { isOpen, closeModal } = useModal(EModalType.CHANGE_USERNAME);
  const { me, askedForUsernameChange, setAskedForUsernameChange } = useAppStore(
    useShallow((state) => ({
      me: state.me,
      askedForUsernameChange: state.askedForUsernameChange,
      setAskedForUsernameChange: state.setAskedForUsernameChange,
    })),
  );
  const changeUsernameMutation = useMutation({
    mutationFn: changeUsername,
    onSuccess: (res) => {
      if (!me || !res.data) return;
      useAppStore.setState({ me: { ...me, username: res.data } });
    },
  });

  const [usernameInput, setUsernameInput] = useState("");
  const [canChangeUsername, setCanChangeUsername] = useState(true);

  if (!me) return null;

  async function handleUsernameChange() {
    if (canChangeUsername && me) {
      const response = await changeUsernameMutation.mutateAsync(usernameInput);
      if (response.success) {
        setAskedForUsernameChange(true);
        closeModal();
      }
    }
  }

  return (
    <Modal
      className="!max-h-80 !w-[30rem] overflow-hidden"
      isOpen={isOpen}
      onClose={closeModal}
      title={"Change Username"}
    >
      <div className="mb-6 flex flex-col gap-1.5">
        <p className={"text-xs text-foreground"}>
          Your account is eligible for a username change. Please enter your new
          username. You will be able to change your username after 14 days.
        </p>
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-sm text-foreground">Username</span>

        <div className="flex flex-col gap-3">
          <Input
            value={usernameInput}
            onChange={(e) => setUsernameInput(e.target.value)}
            variant="secondary"
            placeholder={me ? me.username : ""}
            type="string"
            disabled={!canChangeUsername}
          />

          <Button
            className={cn(
              "w-full",
              !canChangeUsername && "cursor-not-allowed opacity-50",
            )}
            onClick={handleUsernameChange}
          >
            Change
          </Button>
        </div>
      </div>
    </Modal>
  );
}
