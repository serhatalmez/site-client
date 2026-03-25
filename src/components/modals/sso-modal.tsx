"use client";

import CloseIcon from "@/icons/close.svg";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import React, { useMemo, useState } from "react";
import { FaGoogle, FaSteam } from "react-icons/fa";
import useMeasure from "react-use-measure";

import { Modal } from "@/components/modal";
import {
  csgoldLogin,
  csgoldRegister,
  requestPasswordReset,
} from "@/features/auth/domain";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import User from "@/icons/user.svg";
import { cn } from "@/lib/utils";
import { trackSignup } from "@/utils/google";
import toast from "react-hot-toast";
import PasswordRequirements from "../password-requirements";
import { Tabs } from "../tabs";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Switch } from "../ui/switch";

type SSOInputs = {
  email: string;
  password: string;
  username?: string;
  passwordR?: string;
  isSubscribed?: boolean;
};

type SSOModalProps = {
  mode?: "login" | "register";
};

const SSOModal: React.FC<SSOModalProps> = ({ mode }) => {
  const { isOpen, closeModal } = useModal(EModalType.SSO_MODAL);
  const [isLogin, setIsLogin] = useState<boolean>(true);
  const [showForgotPassword, setShowForgotPassword] = useState<boolean>(false);
  const [measureRef, { height }] = useMeasure();

  const [inputs, setInputs] = useState<SSOInputs>({
    email: "",
    password: "",
    username: "",
    passwordR: "",
    isSubscribed: true,
  });

  const isSubmitDisabled = useMemo(() => {
    if (isLogin) {
      return !inputs.email || !inputs.password;
    }

    return (
      !inputs.email ||
      !inputs.username ||
      !inputs.password ||
      !inputs.passwordR ||
      inputs.password !== inputs.passwordR
    );
  }, [
    inputs.email,
    inputs.password,
    inputs.passwordR,
    inputs.username,
    isLogin,
  ]);

  const navigateTo = (url: string, newTab = true) => {
    if (newTab) {
      window.open(url, "_blank");
    } else {
      window.open(url, "_self")?.focus();
    }
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setInputs({
      email: "",
      password: "",
      username: "",
      passwordR: "",
      isSubscribed: true,
    });
  };

  const handleResetPassword = async (email: string) => {
    if (!email) {
      toast.error("Please enter your email address.");
      return;
    }
    const { success } = await requestPasswordReset(email);
    if (success) {
      toast("If the email exists, a password reset link will be sent.");
      setShowForgotPassword(false);
    } else {
      toast.error("Failed to send password reset email. Please try again.");
    }
  };

  if (showForgotPassword) {
    return (
      <Modal
        isOpen={isOpen}
        onClose={() => setShowForgotPassword(false)}
        title="Reset Password"
        className="w-97"
      >
        <div className="flex flex-col gap-4">
          <p className="text-xs font-medium text-light-4">
            Enter the email address associated with your account
          </p>
          <Input
            placeholder="Enter your email"
            variant={"tertiary"}
            type="email"
            name="email"
            value={inputs.email}
            onChange={(e) =>
              setInputs((prev) => ({ ...prev, email: e.target.value }))
            }
            inputSize={"xl"}
            icon={User}
          />

          <Button
            className="w-full"
            onClick={() => handleResetPassword(inputs.email)}
          >
            Recover Password
          </Button>
        </div>
      </Modal>
    );
  }

  return (
    <Modal
      className="w-200 border-0 bg-dark-1 p-0! max-md:max-h-[70dvh]"
      isOpen={isOpen}
      onClose={closeModal}
      contentClassName="p-0"
      fixed
    >
      <div className="relative grid grid-cols-8 max-md:flex max-md:flex-col">
        <motion.div
          className="col-span-5 flex flex-col overflow-hidden max-md:order-2"
          animate={{ height: height || "auto" }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <div ref={measureRef} className="flex flex-col">
            <div className="flex items-center justify-between border-b border-[#303942] p-4">
              <div className="flex items-center gap-2">
                <p className="font-semibold leading-none text-white">
                  {isLogin ? "Welcome Back" : "Register"}
                </p>
              </div>
              <Button
                variant="link"
                onClick={() => {
                  closeModal();
                }}
                className="size-[34px]"
              >
                <CloseIcon className="size-4" />
              </Button>
            </div>

            <div className="flex h-full flex-col justify-between gap-1 p-4">
              <div className="flex flex-col gap-4">
                <Tabs
                  tabs={[
                    {
                      name: "Login",
                      content: (
                        <Login
                          inputs={inputs}
                          setInputs={setInputs}
                          setShowForgotPassword={setShowForgotPassword}
                        />
                      ),
                      onClick: () => {
                        if (!isLogin) toggleMode();
                      },
                    },
                    {
                      name: "Register",
                      content: (
                        <Register inputs={inputs} setInputs={setInputs} />
                      ),
                      onClick: () => {
                        if (isLogin) toggleMode();
                      },
                    },
                  ]}
                  variant="gray"
                  currentIndex={isLogin ? 0 : 1}
                  buttonClassName="h-8"
                />
                <p className="text-xs font-medium text-light-4">
                  By accessing the site you confirm that you are at least 18
                  years old and accept the
                  <Link href="/legal?tab=tos" className="text-white">
                    {" "}
                    Terms of Service
                  </Link>
                  .
                </p>
                <Button
                  variant={"green"}
                  className="w-full"
                  disabled={isSubmitDisabled}
                  onClick={async () => {
                    let success = false;

                    if (isLogin) {
                      success = (
                        await csgoldLogin(inputs.email, inputs.password)
                      ).success;
                    } else {
                      trackSignup("email");
                      success = (
                        await csgoldRegister(
                          inputs.username!,
                          inputs.password!,
                          inputs.email!,
                          inputs.isSubscribed!,
                        )
                      ).success;
                    }

                    if (success) {
                      window.location.reload();
                    }
                  }}
                >
                  {isLogin ? "Login" : "Register"}
                </Button>
              </div>
              <div className="flex flex-col gap-4">
                <div className="my-2 flex h-px w-full items-center justify-center gap-2.5 ">
                  <div className="h-px w-full bg-[#303942]"></div>
                  <span className="whitespace-nowrap text-xs font-semibold text-light-4">
                    OR
                    {!isLogin && <span className="ml-1">⬇︎</span>}
                  </span>
                  <div className="h-px w-full bg-[#303942]"></div>
                </div>
                <div className="flex gap-2 [&_button]:w-full">
                  <Button
                    variant="default"
                    onClick={() => {
                      navigateTo(
                        `${process.env.NEXT_PUBLIC_API_BASE_URL}/auth?provider=GOOGLE&redirect=${window.location.origin}`,
                        false,
                      );
                      if (!isLogin) trackSignup("google");
                    }}
                  >
                    <FaGoogle /> Google
                  </Button>
                  <Button
                    variant="default"
                    onClick={() => {
                      navigateTo(
                        `${process.env.NEXT_PUBLIC_API_BASE_URL}/auth?provider=STEAM&redirect=${window.location.origin}`,
                        false,
                      );
                      if (!isLogin) trackSignup("steam");
                    }}
                  >
                    <FaSteam /> Steam
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
        <div className="relative col-span-3 h-56 overflow-hidden rounded-t-md max-md:order-1 md:h-full md:rounded-br-md md:rounded-tl-none">
          <Image
            src="/assets/auth.webp"
            alt="auth-banner"
            className="object-cover object-center"
            fill
          />
        </div>
      </div>
    </Modal>
  );
};

const Register = ({
  inputs,
  setInputs,
}: {
  inputs: SSOInputs;
  setInputs: React.Dispatch<React.SetStateAction<SSOInputs>>;
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setInputs((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? (checked ? "true" : "false") : value,
    }));
  };

  return (
    <div className="flex flex-col gap-4">
      {(
        [
          {
            name: "email",
            type: "email",
            placeholder: "Email",
          },
          {
            name: "username",
            type: "text",
            placeholder: "Username",
          },
          {
            name: "password",
            type: "password",
            placeholder: "Password",
          },
          {
            name: "passwordR",
            type: "password",
            placeholder: "Repeat Password",
          },
        ] as const
      ).map((field) => (
        <div className="flex flex-col gap-3" key={field.name}>
          <Label className="text-xs font-semibold text-light-3">
            {field.placeholder}
          </Label>
          <Input
            variant={"tertiary"}
            placeholder={field.placeholder}
            type={field.type}
            name={field.name}
            value={inputs[field.name]}
            onChange={handleChange}
            inputSize={"xl"}
          />
          {field.name === "password" && (
            <PasswordRequirements password={inputs.password} />
          )}
        </div>
      ))}
      <div className="flex w-full items-center justify-between">
        <Label>Do you want to receive our newsletter?</Label>
        <Switch
          checked={inputs.isSubscribed}
          onCheckedChange={(checked) =>
            setInputs((prev) => ({
              ...prev,
              isSubscribed: checked,
            }))
          }
          size={"sm"}
        />
      </div>
    </div>
  );
};

const Login = ({
  inputs,
  setInputs,
  setShowForgotPassword,
}: {
  inputs: SSOInputs;
  setInputs: React.Dispatch<React.SetStateAction<SSOInputs>>;
  setShowForgotPassword: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setInputs((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="flex flex-col gap-4">
      {(
        [
          {
            name: "email",
            type: "email",
            placeholder: "Email",
          },
          {
            name: "password",
            type: "password",
            placeholder: "Password",
          },
        ] as const
      ).map((field) => (
        <div className="flex flex-col gap-3" key={field.name}>
          <Label
            className={cn(
              "text-xs font-semibold text-light-3",
              field.name === "password" && "flex items-center justify-between",
            )}
          >
            {field.placeholder}
            {field.name === "password" && (
              <Button
                onClick={() => setShowForgotPassword(true)}
                className="text-[10px] text-light-3 hover:text-light-4 text-right underline font-semibold"
                variant={"link"}
              >
                Forgot your password?
              </Button>
            )}
          </Label>
          <Input
            variant={"tertiary"}
            placeholder={field.placeholder}
            type={field.type}
            name={field.name}
            value={inputs[field.name]}
            onChange={handleChange}
            inputSize={"xl"}
          />
        </div>
      ))}
    </div>
  );
};

export default SSOModal;
