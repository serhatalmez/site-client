import { useState } from "react";
import toast from "react-hot-toast";

import { useAppStore } from "@/features/app/store";
import { checkEmail, csgoldLink } from "@/features/auth/domain";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";

import { useQueryClient } from "@tanstack/react-query";
import { Modal } from "../modal";
import PasswordRequirements from "../password-requirements";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";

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
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  return (
    <Modal
      className="w-100"
      isOpen={isOpen}
      onClose={closeModal}
      title="Link CSGODiamonds Account"
    >
      <div className="relative h-full max-md:flex max-md:flex-col">
        <div className="flex h-full flex-col justify-between gap-3 max-md:order-2">
          {!isLinkingWithEmail && (
            <div className="flex flex-col gap-3">
              <Label>Email</Label>
              <Input
                placeholder={"Enter your email"}
                variant={"tertiary"}
                type="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                inputSize={"xl"}
              />
            </div>
          )}

          <div className="flex flex-col gap-3">
            <Label>New Password</Label>
            <Input
              placeholder={"Enter your new password"}
              variant={"tertiary"}
              type="password"
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              inputSize={"xl"}
            />
            <PasswordRequirements password={password} />
          </div>

          <div className="flex flex-col gap-3">
            <Label>Repeat New Password</Label>
            <Input
              placeholder={"Repeat New Password"}
              type="password"
              name="confirmPassword"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              inputSize={"xl"}
              variant={"tertiary"}
            />
          </div>

          <Button
            className="w-full"
            onClick={async () => {
              const success = await csgoldLink(
                !isLinkingWithEmail ? email : (me?.email ?? ""),
                password,
              );

              if (success) {
                await Promise.all([
                  queryClient.invalidateQueries({ queryKey: ["checkEmail"] }),
                  queryClient.invalidateQueries({ queryKey: ["GET_ME"] }),
                ]);

                closeModal();
                toast.success("Account linked successfully");
              }
            }}
            disabled={password === "" || password !== confirmPassword}
          >
            Link Account
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default CSGoldLink;
