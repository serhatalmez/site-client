import React, {ReactNode} from "react";

import "@/components/Button/Button.scss";

const Button = ({
  type,
  size,
  height,
  width,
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
      style={{ height: `${height}px`, width: `${width}px` }}
      onClick={onClick ? onClick : () => {}}
    >
      {children}

      <div className={`loading ${loading ? "active" : ""}`}>
        <div className="spinner"></div>
      </div>
    </button>
  );
};

interface ButtonProps {
  disabled?: boolean;
  type?: string;
  size?: string;
  height?: number;
  width?: number;
  loading?: boolean;
  className?: string;
  onClick?: () => void;
  children?: ReactNode;
  buttonType?: "submit" | "button";
}

export {Button};
