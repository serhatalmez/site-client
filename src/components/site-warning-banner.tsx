"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import X from "@/icons/x.svg";

const SiteWarningBanner = () => {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div
      className={cn(
        "relative flex w-full items-center justify-start bg-yellow-2 px-4 py-2.5"
      )}
    >
      <p className="text-sm font-bold text-dark-2">
        Crypto deposits are currently experiencing delays due to a provider
        disruption. All credits will be processed once service is fully
        restored.
      </p>
      <Button
        onClick={() => setDismissed(true)}
        variant="ghost"
        className="absolute right-4 top-1/2 -translate-y-1/2 text-dark-2 transition-opacity hover:opacity-70"
      >
        <X style={{ width: 20, height: 20 }} />
      </Button>
    </div>
  );
};

export { SiteWarningBanner };
