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

import { Label } from "../ui/label";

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
  const [flash, setFlash] = useState(false);
  const [errorMessage, setErrorMessage] = useState(
    "You can only change your username once every 14 days.",
  );

  const isMandatoryChange =
    me?.lastUsernameChange === null && !askedForUsernameChange;

  if (!me) return null;

  function triggerErrorFlash(message: string) {
    setFlash(false);
    setErrorMessage("You can only change your username once every 14 days.");
    requestAnimationFrame(() => {
      setErrorMessage(message);
      setFlash(true);
    });
  }

  async function handleUsernameChange() {
    if (canChangeUsername && me) {
      if (usernameInput === me.username) {
        triggerErrorFlash(
          "New username must be different from current username.",
        );
        return;
      }

      try {
        const response =
          await changeUsernameMutation.mutateAsync(usernameInput);
        if (response.success) {
          setAskedForUsernameChange(true);
          closeModal();
        } else {
          triggerErrorFlash(response.data || "Failed to change username");
        }
      } catch (error) {
        triggerErrorFlash("An error occurred while changing username");
      }
      setAskedForUsernameChange(true);
      closeModal();
    } else {
      triggerErrorFlash(
        "You can only change your username once every 14 days.",
      );
    }
  }

  return (
    <Modal
      className="!max-h-80 !w-[25rem] overflow-hidden"
      isOpen={isOpen}
      onClose={isMandatoryChange ? () => {} : closeModal}
      title={isMandatoryChange ? "Choose Your Username" : "Change Username"}
      disableXButton={isMandatoryChange}
    >
      <div className="flex flex-row gap-3">
        <div className="flex !max-h-10 flex-1 items-center rounded bg-dark-2 p-0 shadow-dark-2-box">
          <Input
            value={usernameInput}
            onChange={(e) => setUsernameInput(e.target.value)}
            variant="transparent"
            placeholder={me ? me.username : ""}
            type="string"
            disabled={!canChangeUsername}
          />
        </div>

        <Button
          className={cn(
            "w-24",
            !canChangeUsername && "cursor-not-allowed opacity-50",
          )}
          onClick={handleUsernameChange}
        >
          Change
        </Button>
      </div>
      <div className="mt-6 flex flex-col gap-1.5">
        <Label>Note</Label>
        <p className={cn("text-xs text-foreground", flash && "flash-text")}>
          {isMandatoryChange
            ? "Please choose a username. You can change it again later (once every 14 days)."
            : errorMessage}
        </p>
      </div>
      <style jsx>{`
        @keyframes doubleFlash {
          0% {
            color: #ef4444; /* red-500 */
          }
          25% {
            color: inherit;
          }
          50% {
            color: #ef4444;
          }
          100% {
            color: inherit;
          }
        }

        .flash-text {
          animation: doubleFlash 0.6s ease;
        }
      `}</style>{" "}
    </Modal>
  );
}
