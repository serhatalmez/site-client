"use client";

import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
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

export default function ChangeUsernameReminder() {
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
      className="md:w-[30rem]"
      contentClassName="gap-1.5"
      isOpen={isOpen}
      onClose={() => {
        closeModal();
        if (isBrowser()) {
          localStorage.setItem("ask_for_username_change", "false");
        }
      }}
      title={"Change Username"}
    >
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-1.5">
          <User className="size-3.5 text-light-4" />
          <span className="text-xs font-semibold text-light-4">Username</span>
        </div>

        <div className="flex flex-row items-center gap-2">
          <Input
            value={usernameInput}
            onChange={(e) => setUsernameInput(e.target.value)}
            variant="default"
            className="h-10"
            placeholder={me ? me.username : ""}
            type="string"
          />

          <Button onClick={handleUsernameChange}>Change</Button>
        </div>
      </div>
      <p className={"break-words text-xs font-medium text-light-4"}>
        Your account is eligible for a username change. Please enter your new
        username. You will be able to change your username after 14 days.
      </p>
    </Modal>
  );
}
