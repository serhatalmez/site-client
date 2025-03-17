import { useState } from "react";

import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";

import { Modal } from "../modal";
import PasswordValidation from "../password-validation";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";

const PasswordResetModal: React.FC = () => {
  const { isOpen, closeModal, data } = useModal(EModalType.PASSWORD_RESET);
  const [state, setState] = useState<"sendEmail" | "resetPassword">(
    "resetPassword",
  );
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSendEmail = () => {
    // Send email logic here
    setSent(true);
  };

  const handleReset = () => {
    // Reset password logic here
  };

// Clear states to default on exit 
  const handleClose = () => {
    setEmail("");
    setSent(false);
    setState("sendEmail");
    closeModal();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Reset Password"
      className="w-full !max-w-96"
    >
      <div className="w-full mb-2 max-w-96">
        <div className="flex flex-col gap-2 size-full">
          {state === "sendEmail" ? (
            !sent ? (
              <div className="flex flex-col gap-3 size-full">
                <Label>Email</Label>
                <Input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email"
                  variant="secondary"
                />
                <Button onClick={handleSendEmail}>Recover password</Button>
              </div>
            ) : (
              <div className="flex flex-col gap-3 size-full">
                <h1 className="text-base font-semibold text-center text-foreground">
                  Check your email
                </h1>
                <p className="text-sm text-center text-balance text-gray-extra-light">
                  We have sent a password reset email to {email} with
                  instructions on how to reset your password. If you don&apos;t
                  receive an email, please check your spam folder.
                </p>
                <Button variant="secondary" onClick={handleClose}>
                  Close
                </Button>
              </div>
            )
          ) : (
            <ResetPassword />
          )}
        </div>
      </div>
    </Modal>
  );
};

const ResetPassword: React.FC = () => {
  const [password, setPassword] = useState("");

  return (
    <div className="flex flex-col gap-3 size-full max-w-96">
      <span className="text-sm text-foreground">Enter new password below.</span>
      <div>
        <Label>Password</Label>
        <Input
          placeholder="Password"
          type="password"
          variant="secondary"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
      <div>
        <Label>Confirm Password</Label>
        <Input
          placeholder="Confirm Password"
          type="password"
          variant="secondary"
        />
          </div>
      <PasswordValidation password={password} />
          
      <Button className="">Reset password</Button>
    </div>
  );
};

export { PasswordResetModal, ResetPassword };
