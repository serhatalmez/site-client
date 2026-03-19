import { useState } from "react";
import toast from "react-hot-toast";

import { useAppStore } from "@/features/app/store";
import { checkEmail, csgoldLink } from "@/features/auth/domain";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";

import { Modal } from "../modal";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { useQueryClient } from "@tanstack/react-query";

const CSGoldLink = () => {
  const { me } = useAppStore();
  const { isOpen, closeModal, data } = useModal(EModalType.CSGOLD_LINK);
  const queryClient = useQueryClient();

  const isLinkingWithEmail =
    data &&
    "isLinkingWithEmail" in data &&
    typeof data.isLinkingWithEmail === "boolean"
      ? (data.isLinkingWithEmail as boolean)
      : false;

  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  return (
    <Modal
      className="h-[640px] w-[800px] border-0 bg-dark-3 p-0 "
      isOpen={isOpen}
      onClose={closeModal}
    >
      <div className="relative h-full max-md:flex max-md:flex-col">
        <div className="flex h-full flex-col justify-between gap-3 p-8 max-md:order-2">
          {!isLinkingWithEmail && (
            <div className="flex flex-col gap-3">
              <Label>Email</Label>
              <Input
                placeholder={"Enter your email"}
                type="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                inputSize={"lg"}
              />
            </div>
          )}

          <div className="flex flex-col gap-3">
            <Label>New Password</Label>
            <Input
              placeholder={"Enter your new password"}
              type="password"
              name="newPassword"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              inputSize={"lg"}
            />
          </div>

          <div className="flex flex-col gap-3">
            <Label>Confirm New Password</Label>
            <Input
              placeholder={"Confirm your new password"}
              type="password"
              name="confirmPassword"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              inputSize={"lg"}
            />
          </div>

          <Button
            className="w-full"
            onClick={async () => {
              const success = await csgoldLink(
                !isLinkingWithEmail ? email : (me?.email ?? ""),
                newPassword,
              );

              if (success) {
                await queryClient.invalidateQueries({
                  queryKey: ["checkEmail", "GET_ME"],
                });
                closeModal();
                toast.success("Account linked successfully");
              }
            }}
            disabled={newPassword === "" || newPassword !== confirmPassword}
          >
            Link
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default CSGoldLink;
