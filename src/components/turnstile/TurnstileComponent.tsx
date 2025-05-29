import { Turnstile } from "@marsidev/react-turnstile";
import React from "react";

import { useAppStore } from "@/features/app/store";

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
  const { serverInfo } = useAppStore();

  if (!serverInfo?.cloudflare_siteKey) {
    return;
  }

  return (
    <div className={className}>
      <Turnstile
        siteKey={serverInfo.cloudflare_siteKey}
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
