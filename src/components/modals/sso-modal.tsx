"use client";

import { CheckIcon, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { FaGoogle, FaSteam } from "react-icons/fa";

import { Modal } from "@/components/modal";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import { cn } from "@/lib/utils";

import { Button } from "../ui/button";
import { Checkbox } from "../ui/checkbox";
import { Input } from "../ui/input";
import { Label } from "../ui/label";

type SSOInputs = {
  email: string;
  password: string;
  username?: string;
  passwordR?: string;
};

// Password Validation
const PasswordValidation: React.FC<{ password: string }> = ({ password }) => {
  const validations = [
    { valid: password.length >= 8, text: "8 Characters" },
    { valid: /\d/.test(password), text: "1 Number" },
    { valid: /[A-Z]/.test(password), text: "1 Uppercase letter" },
    { valid: /[a-z]/.test(password), text: "1 Lowercase letter" },
  ];

  return (
    <ul className="mt-3 gap-1">
      <li className="mb-1 text-xs font-bold text-foreground">
        PASSWORD MUST HAVE
      </li>
      {validations.map((v, i) => (
        <li
          key={i}
          className={cn(
            "text-xs flex items-center",
            v.valid ? "text-green-500" : "text-foreground",
          )}
        >
          <div
            className={cn(
              "w-3 h-3 rounded-full flex items-center justify-center mr-1",
              v.valid ? "bg-green-500" : "bg-gray-secondary",
            )}
          >
            {v.valid ? (
              <CheckIcon className="size-2 text-white" />
            ) : (
              <X className="size-2" />
            )}
          </div>
          {v.text}
        </li>
      ))}
    </ul>
  );
};

// Auth Form Input
const FormInput: React.FC<{
  label: string;
  type: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  errorMessage?: string;
  showForgotPassword?: boolean;
}> = ({
  label,
  type,
  name,
  value,
  onChange,
  placeholder,
  errorMessage,
  showForgotPassword,
}) => {
  return (
    <div>
      <div className="mb-1 flex items-center justify-between">
        <Label>{label}</Label>
        {showForgotPassword && (
          <Label className="cursor-pointer text-xs font-medium hover:brightness-125">
            Forgot Password?
          </Label>
        )}
      </div>
      <Input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        variant="secondary"
        className={cn(errorMessage && "border border-red-500")}
      />
      {errorMessage && (
        <p className="mt-1 text-xs text-red-500">{errorMessage}</p>
      )}
    </div>
  );
};

// Auth Form
const AuthForm: React.FC<{
  isLogin: boolean;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  errors: { [key: string]: string | undefined };
  onFieldChange: (name: string, value: string) => void;
}> = ({ isLogin, onSubmit, errors, onFieldChange }) => {
  const [inputs, setInputs] = useState<SSOInputs>({
    email: "",
    password: "",
    username: "",
    passwordR: "",
  });
  const [emailSubscribed, setEmailSubscribed] = useState<boolean>(false);
  const [TOSAccepted, setTOSAccepted] = useState<boolean>(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setInputs((prev) => ({ ...prev, [name]: value }));
    onFieldChange(name, value); // Call parent validation on change
  };

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-2">
      <FormInput
        label="Email"
        type="email"
        name="email"
        value={inputs.email}
        onChange={handleChange}
        placeholder="Email"
        errorMessage={errors.email}
      />
      {!isLogin && (
        <FormInput
          label="Username"
          type="text"
          name="username"
          value={inputs.username || ""}
          onChange={handleChange}
          placeholder="Username"
          errorMessage={errors.username}
        />
      )}

      <>
        <FormInput
          label="Password"
          type="password"
          name="password"
          value={inputs.password}
          onChange={handleChange}
          placeholder="Password"
          errorMessage={errors.password}
          showForgotPassword={isLogin}
        />
        {!isLogin && <PasswordValidation password={inputs.password} />}
      </>
      {!isLogin && (
        <>
          <FormInput
            label="Repeat Password"
            type="password"
            name="passwordR"
            value={inputs.passwordR || ""}
            onChange={handleChange}
            placeholder="Repeat Password"
            errorMessage={errors.passwordR}
          />
          <div className="mt-2">
            <div className="flex items-start gap-2.5 text-xs text-foreground">
              <Checkbox
                checked={TOSAccepted}
                onCheckedChange={(checked) => {
                  setTOSAccepted(checked as boolean);
                  onFieldChange("TOSAccepted", checked ? "on" : "off");
                }}
              />
              <span>
                By accessing the site you confirm that you are at least 18 years
                old and accept the
                <Link href="/tos" className="text-white">
                  {" "}
                  Terms of Service
                </Link>
              </span>
            </div>
            {errors.TOSAccepted && (
              <p className="mt-1 text-xs text-red-500">{errors.TOSAccepted}</p>
            )}
            <div className="mt-2 flex items-start gap-2.5 text-wrap text-xs text-foreground">
              <Checkbox
                checked={emailSubscribed}
                onCheckedChange={() => setEmailSubscribed(!emailSubscribed)}
              />
              I&apos;d like to receive valuable promotions, bonuses or
              information via email
            </div>
          </div>
        </>
      )}
      <Button type="submit" className="mt-4 w-full">
        {isLogin ? "Login" : "Register"}
      </Button>
    </form>
  );
};

// SSOModal
const SSOModal: React.FC = () => {
  const { isOpen, closeModal } = useModal(EModalType.SSO_MODAL);
  const [isLogin, setIsLogin] = useState<boolean>(true);
  const [errors, setErrors] = useState<{ [key: string]: string | undefined }>(
    {},
  );
  const [formValues, setFormValues] = useState<Record<string, string>>({
    email: "",
    password: "",
    username: "",
    passwordR: "",
    TOSAccepted: "off",
  });

  const navigateTo = (url: string, newTab = true) => {
    if (newTab) {
      window.open(url, "_blank");
    } else {
      window.open(url, "_self")?.focus();
    }
  };

  const toggleMode = () => setIsLogin(!isLogin);

  // Regex Errors
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;
  const passwordRegex = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}$/;

  const validateField = (name: string, value: string) => {
    switch (name) {
      case "email":
        if (!value) return "Email is required";
        if (!emailRegex.test(value)) return "Invalid email format";
        return undefined;

      case "username":
        if (!isLogin) {
          if (!value) return "Username is required";
          if (!usernameRegex.test(value))
            return "Username must be 3-20 characters (letters, numbers, or underscores)";
        }
        return undefined;

      case "password":
        if (!value) return "Password is required";
        if (!passwordRegex.test(value))
          return "Password must be 8+ characters with 1 number, 1 uppercase, and 1 lowercase";
        return undefined;

      case "passwordR":
        if (!isLogin) {
          if (!value) return "Please repeat your password";
          if (value !== formValues.password) return "Passwords do not match";
        }
        return undefined;

      case "TOSAccepted":
        if (!isLogin && value !== "on")
          return "You must accept the Terms of Service and be 18+";
        return undefined;

      default:
        return undefined;
    }
  };

  const handleFieldChange = (name: string, value: string) => {
    setFormValues((prev) => ({ ...prev, [name]: value }));
    const error = validateField(name, value);
    setErrors((prev) => ({
      ...prev,
      [name]: error,
    }));
  };

  const validateForm = () => {
    const newErrors: { [key: string]: string | undefined } = {};

    newErrors.email = validateField("email", formValues.email);
    newErrors.password = validateField("password", formValues.password);

    if (!isLogin) {
      newErrors.username = validateField("username", formValues.username || "");
      newErrors.passwordR = validateField(
        "passwordR",
        formValues.passwordR || "",
      );
      newErrors.TOSAccepted = validateField(
        "TOSAccepted",
        formValues.TOSAccepted,
      );
    }

    return Object.fromEntries(
      Object.entries(newErrors).filter(([_, value]) => value !== undefined),
    );
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const validationErrors = validateForm();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      // AUTH LOGIC HERE
    }
  };

  return (
    <Modal className="p-0" isOpen={isOpen} onClose={closeModal}>
      <div className="relative grid grid-cols-5 max-md:flex max-md:flex-col">
        <div className="col-span-3 flex flex-col gap-3 p-8 max-md:order-2">
          <h1 className="text-xl font-semibold">
            {isLogin ? "Login" : "Register"}
          </h1>
          <AuthForm
            isLogin={isLogin}
            onSubmit={handleSubmit}
            errors={errors}
            onFieldChange={handleFieldChange}
          />
          <div className="flex h-px w-full items-center justify-center bg-foreground/20">
            <span className="bg-gray-main px-4 text-[10px] text-foreground/20">
              OR
            </span>
          </div>
          <div className="flex gap-2 [&_button]:w-full">
            <Button variant="secondary">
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
export { SSOModal };
