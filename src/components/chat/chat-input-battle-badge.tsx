import { t } from "@lingui/core/macro";

import LinkIcon from "@/icons/link.svg";
import { cn } from "@/lib/utils";

interface ChatInputBattleBadgeProps {
  visible: boolean;
  embedError: boolean;
}

export function ChatInputBattleBadge({
  visible,
  embedError,
}: ChatInputBattleBadgeProps) {
  if (!visible) return null;

  return (
    <div
      className={cn(
        "mx-1 p-2 rounded-sm border",
        !embedError && "bg-blue-500/10 border-blue-500/20",
        embedError && "bg-red-500/10 border-red-500/20",
      )}
    >
      <div className="flex items-center gap-2">
        <div
          className={cn(
            "size-8 rounded-sm flex items-center justify-center p-1",
            !embedError && "bg-blue-500/20",
            embedError && "bg-red-500/20",
          )}
        >
          <LinkIcon
            className={cn(
              "size-4",
              !embedError && "text-blue-400",
              embedError && "text-red-400",
            )}
          />
        </div>
        <div className="flex-1">
          {!embedError ? (
            <div className="text-xs font-semibold text-blue-400">
              {t`Battle Share`}
            </div>
          ) : (
            <div className="text-xs font-semibold text-red-400">
              {t`Battle not found`}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
