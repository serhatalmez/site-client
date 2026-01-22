"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useMemo, useState } from "react";
import { FaGoogle, FaSteam } from "react-icons/fa";

import { Modal } from "@/components/modal";
import { csgoldLogin, csgoldRegister } from "@/features/auth/domain";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import { trackSignup } from "@/utils/google";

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
      className="h-[640px] w-[800px] border-0 bg-dark-3 p-0 "
      isOpen={isOpen}
      onClose={closeModal}
    >
      <div className="relative grid h-full grid-cols-8 max-md:flex max-md:flex-col">
        <div className="col-span-5 flex h-full flex-col justify-between gap-3 p-8 max-md:order-2">
          <h1 className="text-xl font-semibold">
            {isLogin ? "Login" : "Register"}
          </h1>

          {isLogin ? (
            <Login inputs={inputs} setInputs={setInputs} />
          ) : (
            <Register inputs={inputs} setInputs={setInputs} />
          )}
          <p className="text-xs font-medium text-light-4">
            By accessing the site you confirm that you are at least 18 years old
            and accept the
            <Link href="/legal?tab=tos" className="text-white">
              {" "}
              Terms of Service
            </Link>
            .
          </p>
          <Button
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
          <div className="my-2 flex h-px w-full items-center justify-center bg-light-5">
            <span className="bg-dark-3 px-4 text-xs font-semibold text-light-4">
              OR
            </span>
          </div>
          <div className="flex gap-2 [&_button]:w-full">
            <Button
              variant="secondary"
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
              variant="secondary"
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
          <div
            onClick={toggleMode}
            className="mt-2 w-full cursor-pointer text-center text-light-4"
          >
            {isLogin ? "Don't have an account?" : "Already have an account?"}
            <span className="font-medium text-white">
              {" "}
              {isLogin ? "Register" : "Login"}
            </span>
          </div>
        </div>
        <div className="col-span-3 h-56 overflow-hidden rounded-t-md max-md:order-1 md:h-full md:rounded-br-md md:rounded-tl-none">
          <Image
            src="/assets/auth.png"
            alt="auth-banner"
            className="size-full object-cover object-top"
            width={372}
            height={456}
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
    <>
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
          <Label> {field.placeholder}</Label>
          <Input
            placeholder={field.placeholder}
            type={field.type}
            name={field.name}
            value={inputs[field.name]}
            onChange={handleChange}
            inputSize={"lg"}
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
    </>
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
    <>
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
          <Label> {field.placeholder}</Label>
          <Input
            placeholder={field.placeholder}
            type={field.type}
            name={field.name}
            value={inputs[field.name]}
            onChange={handleChange}
            inputSize={"lg"}
          />
        </div>
      ))}
    </>
  );
};

export default SSOModal;
