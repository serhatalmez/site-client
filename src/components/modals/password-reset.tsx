import {
  changePassword,
  changePasswordBySignature,
} from "@/features/auth/domain";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import Eye from "@/icons/eye.svg";
import Hidden from "@/icons/hidden.svg";
import { useState } from "react";
import toast from "react-hot-toast";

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
  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <Modal
      className="w-98"
      isOpen={isOpen}
      onClose={closeModal}
      title="Reset Password"
    >
      <p className="text-xs font-medium text-light-4">
        Create a new password for your account
      </p>
      <div className="relative h-full flex flex-col gap-4">
        {(!signature || isLinking || isLinkingWithEmail) && (
          <div className="flex flex-col gap-3">
            <Label className="font-semibold text-xs text-light-4">
              Old Password
            </Label>
            <Input
              placeholder={"Enter your old password"}
              variant={"tertiary"}
              type={showOldPassword ? "text" : "password"}
              name="oldPassword"
              value={oldPassword}
              onChange={(e) => setOldPassword(e.target.value)}
              inputSize={"xl"}
              right={
                <button
                  type="button"
                  onClick={() => setShowOldPassword(!showOldPassword)}
                  className="cursor-pointer"
                >
                  {showOldPassword ? (
                    <Hidden className="size-4" />
                  ) : (
                    <Eye className="size-4" />
                  )}
                </button>
              }
            />
          </div>
        )}

        <div className="flex flex-col gap-3">
          <Label className="font-semibold text-xs text-light-4">
            New Password
          </Label>
          <Input
            placeholder={"Enter your new password"}
            variant={"tertiary"}
            type={showNewPassword ? "text" : "password"}
            name="newPassword"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            inputSize={"xl"}
            right={
              <button
                type="button"
                onClick={() => setShowNewPassword(!showNewPassword)}
                className="cursor-pointer"
              >
                {showNewPassword ? (
                  <Hidden className="size-4" />
                ) : (
                  <Eye className="size-4" />
                )}
              </button>
            }
          />
          <PasswordRequirements password={newPassword} />
        </div>

        <div className="flex flex-col gap-3">
          <Label className="font-semibold text-xs text-light-4">
            Confirm New Password
          </Label>
          <Input
            placeholder={"Confirm your new password"}
            variant={"tertiary"}
            type={showConfirmPassword ? "text" : "password"}
            name="confirmPassword"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            inputSize={"xl"}
            right={
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="cursor-pointer"
              >
                {showConfirmPassword ? (
                  <Hidden className="size-4" />
                ) : (
                  <Eye className="size-4" />
                )}
              </button>
            }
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
          Change Password
        </Button>
      </div>
    </Modal>
  );
};

export default PasswordReset;
