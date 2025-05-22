import { Check, Copy } from "lucide-react";
import { useState } from "react";

import { cn } from "@/lib/utils";

import { Button } from "./ui/button";

enum IconSize {
  SMALL = "size-3",
  MEDIUM = "size-4",
  LARGE = "size-5",
}

interface CopyableFieldProps {
  text: string;
  label: string;
  iconSize?: IconSize;
  color?: string;
  className?: string;
  disabled?: boolean;
}

const CopyableField = ({
  text,
  label,
  iconSize,
  color,
  className = "max-w-[22rem]",
  disabled = false,
}: CopyableFieldProps) => {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleCopy = async (text: string, field: string) => {
    if (!text) return;
    await navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 1000);
  };

  return (
    <div className="group flex w-full items-center justify-between gap-1">
      <p
        className={cn(
          "truncate text-sm font-semibold",
          className,
          color || "text-light-4",
        )}
        title={text || "Not available"}
      >
        {text || "Not available"}
      </p>
      <Button
        onClick={() => handleCopy(text, label)}
        size={"xs-icon"}
        variant={"ghost"}
        disabled={!text || disabled}
      >
        {copiedField === label ? (
          <Check className={iconSize || IconSize.MEDIUM} />
        ) : (
          <Copy className={iconSize || IconSize.MEDIUM} />
        )}
      </Button>
    </div>
  );
};

export default CopyableField;

export { IconSize };
