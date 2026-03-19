import { useState } from "react";
import toast from "react-hot-toast";

import { useAppStore } from "@/features/app/store";
import { checkEmail, csgoldLink } from "@/features/auth/domain";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";

import { Modal } from "../modal";
import PasswordRequirements from "../password-requirements";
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
  const [password, setPassword] = useState("");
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
            <Label>Password</Label>
            <Input
              placeholder={"Password"}
              type="password"
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              inputSize={"lg"}
            />
            <PasswordRequirements password={password} />
          </div>

          <div className="flex flex-col gap-3">
            <Label>Repeat Password</Label>
            <Input
              placeholder={"Repeat Password"}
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
            Link
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default CSGoldLink;
