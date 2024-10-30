import React, { ReactNode } from "react";

import "@/components/Button/Button.scss";
import { twMerge } from "tailwind-merge";

const IconButton = ({ icon, onClick, loading, disabled }: IconButtonProps) => {
  disabled = disabled || loading;

  return (
    <button
      className={twMerge(
        "flex items-center font-light justify-center rounded-sm bg-gray-secondary border !border-gray-main text-white/50 px-3"
      )}
      onClick={onClick && !disabled ? onClick : undefined}
    >
      {icon}
      {loading && (
        <div className={`loading ${loading ? "active" : ""}`}>
          <div className="spinner"></div>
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
