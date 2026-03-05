import Info from "@/icons/info_filled.svg";
import Warn from "@/icons/warning.svg";
import { cn } from "@/lib/utils";

const DashedWarningBox = ({
  message,
  variant = "default",
  type,
}: {
  message: string | React.ReactNode;
  variant?: "default" | "new";
  type?: string;
}) => {
  const isWarning = type === "warning";

  return (
    <div
      className={cn(
        "rounded-lg border-2 border-dashed border-light-5 bg-dark-1 p-4 text-sm font-medium",
        "flex items-center gap-3 text-light-3",
        variant === "new" && "bg-light-5! border-none! text-light-4",
      )}
    >
      <div className={cn("flex items-center gap-3")}>
        {isWarning ? (
          <Warn className="size-3.5" />
        ) : (
          <Info className="size-3.5" />
        )}
      </div>
      <div>{message}</div>
    </div>
  );
};

export default DashedWarningBox;
