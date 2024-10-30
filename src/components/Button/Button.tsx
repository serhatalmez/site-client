import React, { ReactNode } from "react";

import "@/components/Button/Button.scss";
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
      type={buttonType ? buttonType : "button"}
      className={twMerge(
        "flex items-center font-light justify-center rounded-sm bg-gray-secondary border !border-gray-main text-white/50 px-3",
        type && `button-${type}`,
        size && `button-${size}`,
        className
      )}
      onClick={onClick && !disabled ? onClick : undefined}
    >
      {icon && icon}
      {children}

      {loading && (
        <div className={`loading ${loading ? "active" : ""}`}>
          <div className="spinner"></div>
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
