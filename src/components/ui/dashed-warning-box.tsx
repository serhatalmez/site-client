import Info from "@/icons/info_filled.svg";
import Warn from "@/icons/warning.svg";

const DashedWarningBox = ({
  message,
  type,
}: {
  message: string | React.ReactNode;
  type?: string;
}) => {
  const isWarning = type === "warning";

  return (
    <div
      className={`rounded-lg border-2 border-dashed border-light-5 bg-dark-1 p-4 text-sm font-medium ${
        isWarning
          ? "flex flex-col items-start gap-3 text-light-3"
          : "flex items-center gap-3 text-light-3"
      }`}
    >
      <div className={`flex items-center gap-3 ${isWarning ? "" : ""}`}>
        {isWarning ? (
          <>
            <Warn className="size-4 text-light-2" />
            <div className="text-light-2">Warning</div>
          </>
        ) : (
          <Info className="size-5" />
        )}
      </div>
      <div className={isWarning ? "text-light-3" : ""}>{message}</div>
    </div>
  );
};

export default DashedWarningBox;
