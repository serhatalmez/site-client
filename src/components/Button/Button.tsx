import type { ReactNode } from "react";
import React from "react";
import { twMerge } from "tailwind-merge";

const Button = ({
  type,
  size,
  icon,
  loading,
  className,
  onClick,
  children,
  disabled,
  buttonType,
}: ButtonProps) => {
  return (
    <button
      type={buttonType || "button"}
      className={twMerge(
        "flex items-center justify-center rounded-sm border !border-gray-main bg-gray-secondary px-3 font-medium text-white/50",
        type && `button-${type}`,
        size && `button-${size}`,
        className,
      )}
      onClick={onClick && !disabled ? onClick : undefined}
    >
      {icon && icon}
      {children}

      {loading && (
        <div className={`loading ${loading ? "active" : ""}`}>
          <div className="spinner" />
        </div>
      )}
    </button>
  );
};

interface ButtonProps {
  disabled?: boolean;
  icon?: ReactNode;
  type?: string;
  size?: string;
  loading?: boolean;
  className?: string;
  onClick?: () => void;
  children?: ReactNode;
  buttonType?: "submit" | "button";
}

export { Button };
