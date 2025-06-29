import { Turnstile } from "@marsidev/react-turnstile";
import React from "react";

interface TurnstileComponentProps {
  onSuccess: (token: string) => void;
  onError?: (error: string) => void;
  onLoad?: () => void;
  className?: string;
  theme?: "light" | "dark" | "auto";
  size?: "normal" | "compact" | "invisible" | "flexible";
}

export const TurnstileComponent: React.FC<TurnstileComponentProps> = ({
  onSuccess,
  onError,
  onLoad,
  className = "",
  theme = "dark",
  size = "normal",
}) => {
  const siteKey = "0x4AAAAAABfD_-VbQHGRK2ME";

  if (!siteKey) {
    return;
  }

  return (
    <div className={className}>
      <Turnstile
        siteKey={siteKey}
        onSuccess={onSuccess}
        onLoad={onLoad}
        options={{
          theme,
          size,
        }}
      />
    </div>
  );
};
