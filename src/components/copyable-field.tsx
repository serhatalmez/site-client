import { Check, Copy } from "lucide-react";
import { useState } from "react";

enum IconSize {
  SMALL = "size-3",
  MEDIUM = "size-4",
  LARGE = "size-5",
}

interface CopyableFieldProps {
  text: string;
  label: string;
  iconSize?: IconSize;
}

const CopyableField = ({ text, label, iconSize }: CopyableFieldProps) => {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleCopy = async (text: string, field: string) => {
    if (!text) return;
    await navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <div className="group flex items-center justify-between gap-2">
      <p className="break-all text-sm text-foreground">
        {text || "Not available"}
      </p>
      <button
        onClick={() => handleCopy(text, label)}
        className="text-gray-t flex items-center justify-center rounded p-1 hover:text-white-b"
        disabled={!text}
      >
        {copiedField === label ? (
          <Check className={iconSize || IconSize.MEDIUM} />
        ) : (
          <Copy className={iconSize || IconSize.MEDIUM} />
        )}
      </button>
    </div>
  );
};

export default CopyableField;

export { IconSize };
