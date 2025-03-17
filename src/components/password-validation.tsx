"use client";

import { CheckIcon, X } from "lucide-react";
import React from "react";

import { cn } from "@/lib/utils";

// Password validation rules
export const passwordRules = {
  minLength: {
    test: (password: string) => password.length >= 8,
    text: "8 Characters",
  },
  hasNumber: {
    test: (password: string) => /\d/.test(password),
    text: "1 Number",
  },
  hasUppercase: {
    test: (password: string) => /[A-Z]/.test(password),
    text: "1 Uppercase letter",
  },
  hasLowercase: {
    test: (password: string) => /[a-z]/.test(password),
    text: "1 Lowercase letter",
  },
};

// Full password regex (combines all rules)
export const passwordRegex = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}$/;

// Check if password meets all requirements
export const isPasswordValid = (password: string): boolean => {
  return passwordRegex.test(password);
};

// Get all validation results
export const getPasswordValidationResults = (password: string) => {
  return Object.values(passwordRules).map((rule) => ({
    valid: rule.test(password),
    text: rule.text,
  }));
};

// Visual component for password validation
export const PasswordValidation: React.FC<{
  password: string;
  className?: string;
}> = ({ password, className }) => {
  const validations = getPasswordValidationResults(password);

  return (
    <ul className={cn(" gap-1", className)}>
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
              <CheckIcon className="text-white size-2" />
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

export default PasswordValidation;
