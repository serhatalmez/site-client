import "@/components/Button/Button.scss";

import type { ReactNode } from "react";
import React from "react";
import { twMerge } from "tailwind-merge";

const IconButton = ({ icon, onClick, loading, disabled }: IconButtonProps) => {
  disabled = disabled || loading;

  return (
    <button
      className={twMerge(
        "flex items-center justify-center rounded-sm border !border-gray-main bg-gray-secondary px-3 font-light text-white/50",
      )}
      onClick={onClick && !disabled ? onClick : undefined}
    >
      {icon}
      {loading && (
        <div className={`loading ${loading ? "active" : ""}`}>
          <div className="spinner" />
        </div>
      )}
    </button>
  );
};

interface IconButtonProps {
  icon: ReactNode;
  onClick?: () => void;
  loading?: boolean;
  disabled?: boolean;
}

export { IconButton };
