"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { FaGoogle, FaSteam } from "react-icons/fa";

import { Modal } from "@/components/modal";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";

import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";

type SSOInputs = {
  email: string;
  password: string;
  username?: string;
  passwordR?: string;
};

const SSOModal: React.FC = () => {
  const { isOpen, closeModal } = useModal(EModalType.SSO_MODAL);
  const [isLogin, setIsLogin] = useState<boolean>(true);

  const navigateTo = (url: string, newTab = true) => {
    if (newTab) {
      window.open(url, "_blank");
    } else {
      window.open(url, "_self")?.focus();
    }
  };

  const toggleMode = () => setIsLogin(!isLogin);

  return (
    <Modal className="p-0" isOpen={isOpen} onClose={closeModal}>
      <div className="relative grid grid-cols-5 max-md:flex max-md:flex-col">
        <div className="col-span-3 flex flex-col gap-3 p-8 max-md:order-2">
          <h1 className="text-xl font-semibold">
            {isLogin ? "Login" : "Register"}
          </h1>
          {/* <div className="flex gap-2 [&_button]:w-full">
            <Button
              variant={isLogin ? "default" : "secondary"}
              onClick={toggleMode}
            >
              Login
            </Button>
            <Button
              variant={!isLogin ? "default" : "secondary"}
              onClick={toggleMode}
            >
              Register
            </Button>
          </div> */}

          {isLogin ? <Login /> : <Register />}
          <p className="text-xs text-foreground">
            By accessing the site you confirm that you are at least 18 years old
            and accept the
            <Link href="/tos" className="text-white">
              {" "}
              Terms of Service
            </Link>
          </p>
          <Button className="w-full" disabled={true}>
            {isLogin ? "Login" : "Register"}
          </Button>
          <div className="flex h-px w-full items-center justify-center bg-foreground/20">
            <span className="bg-gray-main px-4 text-[10px] text-foreground/20">
              OR
            </span>
          </div>
          <div className="flex gap-2 [&_button]:w-full">
            <Button variant="secondary" disabled={true}>
              <FaGoogle /> Google
            </Button>
            <Button
              variant="secondary"
              onClick={() =>
                navigateTo(
                  `${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/steam`,
                  false,
                )
              }
            >
              <FaSteam /> Steam
            </Button>
          </div>
          <div
            onClick={toggleMode}
            className="mt-2 w-full cursor-pointer text-center text-gray-extra-light"
          >
            {isLogin ? "Don't have an account?" : "Already have an account?"}
            <span className="text-white">
              {" "}
              {isLogin ? "Register" : "Login"}
            </span>
          </div>
        </div>
        <div className="col-span-2 overflow-hidden max-md:order-1 max-md:h-56">
          <Image
            src="/assets/v2/auth_banner.webp"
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

const Register: React.FC = () => {
  const [inputs, setInputs] = useState<SSOInputs>({
    email: "",
    username: "",
    password: "",
    passwordR: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setInputs((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <>
      {(["email", "username", "password", "passwordR"] as const).map(
        (field) => (
          <div key={field}>
            <Label>{field.charAt(0).toUpperCase() + field.slice(1)}</Label>
            <Input
              placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
              type={field}
              name={field}
              value={inputs[field]}
              onChange={handleChange}
              variant="secondary"
              disabled={true}
            />
          </div>
        ),
      )}
    </>
  );
};

const Login: React.FC = () => {
  const [inputs, setInputs] = useState<Pick<SSOInputs, "email" | "password">>({
    email: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setInputs((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <>
      {(["email", "password"] as const).map((field) => (
        <div key={field}>
          <Label>{field.charAt(0).toUpperCase() + field.slice(1)}</Label>
          <Input
            placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
            type={field}
            name={field}
            value={inputs[field]}
            onChange={handleChange}
            variant="secondary"
            disabled={true}
          />
        </div>
      ))}
    </>
  );
};

export { SSOModal };
