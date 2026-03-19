import { useState } from "react";
import toast from "react-hot-toast";

import {
  changePassword,
  changePasswordBySignature,
} from "@/features/auth/domain";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";

import { Modal } from "../modal";
import PasswordRequirements from "../password-requirements";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";

const PasswordReset = () => {
  const { isOpen, closeModal, data } = useModal(EModalType.PASSWORD_RESET);

  const signature =
    data && "signature" in data && typeof data.signature === "string"
      ? (data.signature as string)
      : undefined;

  const isLinking =
    data && "linking" in data && typeof data.linking === "boolean"
      ? (data.linking as boolean)
      : false;

  const isLinkingWithEmail =
    data &&
    "linkingWithEmail" in data &&
    typeof data.linkingWithEmail === "boolean"
      ? (data.linkingWithEmail as boolean)
      : false;

  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  return (
    <Modal className="w-96" isOpen={isOpen} onClose={closeModal}>
      <div className="relative h-full max-md:flex max-md:flex-col">
        <div className="flex h-full flex-col gap-3 max-md:order-2">
          {(!signature || isLinking || isLinkingWithEmail) && (
            <div className="flex flex-col gap-3">
              <Label>Old Password</Label>
              <Input
                placeholder={"Enter your old password"}
                variant={"tertiary"}
                type="password"
                name="oldPassword"
                value={oldPassword}
                onChange={(e) => setOldPassword(e.target.value)}
                inputSize={"lg"}
              />
            </div>
          )}

          <div className="flex flex-col gap-3">
            <Label>New Password</Label>
            <Input
              placeholder={"Enter your new password"}
              variant={"tertiary"}
              type="password"
              name="newPassword"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              inputSize={"lg"}
            />
            <PasswordRequirements password={newPassword} />
          </div>

          <div className="flex flex-col gap-3">
            <Label>Confirm New Password</Label>
            <Input
              placeholder={"Confirm your new password"}
              variant={"tertiary"}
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
              const success = signature
                ? await changePasswordBySignature(signature, newPassword)
                : await changePassword(oldPassword, newPassword);

              if (success) {
                closeModal();
                toast.success("Password changed successfully");
              }
            }}
            disabled={newPassword === "" || newPassword !== confirmPassword}
          >
            Reset Password
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default PasswordReset;
