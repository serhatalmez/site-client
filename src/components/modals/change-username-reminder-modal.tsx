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
import User from "@/icons/user.svg";
import { isBrowser } from "@/utils/is-browser";

export default function ChangeUsernameReminderModal() {
  const { isOpen, closeModal } = useModal(EModalType.CHANGE_USERNAME_REMINDER);
  const [usernameInput, setUsernameInput] = useState("");

  const { me } = useAppStore(
    useShallow((state) => ({
      me: state.me,
    })),
  );

  const changeUsernameMutation = useMutation({
    mutationFn: changeUsername,
    onSuccess: (res) => {
      if (!me || !res.data) return;
      useAppStore.setState({ me: { ...me, username: res.data } });
    },
  });

  if (!me) return null;

  async function handleUsernameChange() {
    if (me) {
      const response = await changeUsernameMutation.mutateAsync(usernameInput);

      if (response.success) {
        if (isBrowser()) {
          localStorage.setItem("ask_for_username_change", "false");
        }

        closeModal();
      }
    }
  }

  return (
    <Modal
      className="!max-h-80 !w-[30rem] overflow-hidden bg-dark-2"
      isOpen={isOpen}
      onClose={() => {
        closeModal();
        if (isBrowser()) {
          localStorage.setItem("ask_for_username_change", "false");
        }
      }}
      title={"Change Username"}
    >
      <p className={"mb-6 break-words text-xs font-medium text-light-3"}>
        Your account is eligible for a username change. Please enter your new
        username. You will be able to change your username after 14 days.
      </p>

      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <User className="size-5 text-light-3" />
          <span className="text-sm font-semibold text-light-3">Username</span>
        </div>

        <div className="flex flex-row gap-3">
          <Input
            value={usernameInput}
            onChange={(e) => setUsernameInput(e.target.value)}
            variant="default"
            className="h-12"
            placeholder={me ? me.username : ""}
            type="string"
          />

          <Button
            variant={"secondary"}
            className="h-12"
            onClick={handleUsernameChange}
          >
            Change
          </Button>
        </div>
      </div>
    </Modal>
  );
}
