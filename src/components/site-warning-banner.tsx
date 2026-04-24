"use client";

import X from "@/icons/x.svg";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { Button } from "./ui/button";

const SiteWarningBanner = () => {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div
      className={cn(
        "relative flex w-full items-center justify-start bg-yellow-2 px-4 py-2.5",
      )}
    >
      <p className="text-sm font-bold text-dark-2">
        The site will enter maintenance on Sunday, April 26, following the end
        of the weekly race.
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

