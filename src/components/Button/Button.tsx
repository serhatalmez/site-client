import React, { ReactNode } from "react";

import "@/components/Button/Button.scss";

const Button = ({
  type,
  size,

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
      className={`button ${disabled ? "disabled" : ""} ${type ? type : ""} ${
        size ? size : ""
      }${className ? ` ${className}` : ""}`}
      onClick={onClick ? onClick : () => {}}
    >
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
  type?: string;
  size?: string;
  loading?: boolean;
  className?: string;
  onClick?: () => void;
  children?: ReactNode;
  buttonType?: "submit" | "button";
}

export { Button };
