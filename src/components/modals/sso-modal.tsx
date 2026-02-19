"use client";

import CloseIcon from "@/icons/close.svg";
import Image from "next/image";
import Link from "next/link";
import React, { useMemo, useState } from "react";
import { FaGoogle, FaSteam } from "react-icons/fa";

import { Modal } from "@/components/modal";
import { csgoldLogin, csgoldRegister } from "@/features/auth/domain";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import { trackSignup } from "@/utils/google";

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
  const [isLogin, setIsLogin] = useState<boolean>(mode !== "register");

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

  return (
    <Modal
      className="h-[640px] w-[800px] border-0 bg-dark-1 !p-0 max-md:max-h-[70dvh]"
      isOpen={isOpen}
      onClose={closeModal}
      contentClassName="p-0"
    >
      <div className="relative grid h-full grid-cols-8 max-md:flex max-md:flex-col">
        <div className="col-span-5 flex h-full flex-col max-md:order-2">
          <div className="p-4 flex items-center justify-between border-b border-[#303942]">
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

          <div className="flex flex-col justify-between h-full gap-1 p-4">
            <div className="flex flex-col gap-4">
              <Tabs
                tabs={[
                  {
                    name: "Login",
                    content: <Login inputs={inputs} setInputs={setInputs} />,
                    onClick: () => {
                      if (!isLogin) toggleMode();
                    },
                  },
                  {
                    name: "Register",
                    content: <Register inputs={inputs} setInputs={setInputs} />,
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
                By accessing the site you confirm that you are at least 18 years
                old and accept the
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
                    success = (await csgoldLogin(inputs.email, inputs.password))
                      .success;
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
              <div className="my-2 flex h-px gap-2.5 w-full items-center justify-center ">
                <div className="h-px w-full bg-[#303942]"></div>
                <span className="text-xs font-semibold text-light-4 whitespace-nowrap">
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
          <Label className="text-light-3 font-semibold text-xs">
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
}: {
  inputs: SSOInputs;
  setInputs: React.Dispatch<React.SetStateAction<SSOInputs>>;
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
          <Label className="text-light-3 font-semibold text-xs">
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
        </div>
      ))}
    </div>
  );
};

export default SSOModal;
